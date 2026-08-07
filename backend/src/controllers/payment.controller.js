const { PrismaClient } = require('@prisma/client');
const { asyncHandler } = require('../middleware/error.middleware');
const { v4: uuidv4 } = require('uuid');
const crypto = require('crypto');
const prisma = new PrismaClient();

/**
 * Initiate Flutterwave payment.
 * Returns the inline payment config for the frontend SDK.
 */
exports.initiate = asyncHandler(async (req, res) => {
  const { amount, bookingId, orderId, method, customerName, customerEmail, customerPhone } = req.body;

  const txRef = `NEMIS-${uuidv4()}`;

  // Record pending payment in DB
  const payment = await prisma.payment.create({
    data: {
      txRef,
      amount: parseFloat(amount),
      currency: 'NGN',
      method: method || 'card',
      status: 'PENDING',
      ...(bookingId && { bookingId }),
      ...(orderId && { orderId }),
    },
  });

  // Return the Flutterwave inline config to the frontend
  res.json({
    success: true,
    data: {
      public_key: process.env.FLW_PUBLIC_KEY,
      tx_ref: txRef,
      amount,
      currency: 'NGN',
      payment_options: 'card,banktransfer,ussd',
      customer: { email: customerEmail, phone_number: customerPhone, name: customerName },
      customizations: {
        title: "Nemi's Hair",
        description: bookingId ? 'Appointment booking' : 'Product order',
        logo: 'https://nemishair.com/logo.png',
      },
      meta: { paymentId: payment.id, bookingId, orderId },
    },
  });
});

/**
 * Flutterwave webhook handler.
 * Must receive raw body — registered before express.json() in app.js.
 */
exports.handleWebhook = async (req, res) => {
  try {
    // Verify webhook signature
    const hash = req.headers['verif-hash'] || req.headers['x-flw-signature'];
    if (hash !== process.env.FLW_SECRET_HASH) {
      return res.status(401).send('Unauthorized');
    }

    const payload = JSON.parse(req.body.toString());
    if (payload.event !== 'charge.completed') return res.sendStatus(200);

    const { tx_ref, status, id: flwId, amount } = payload.data;

    // Re-verify with Flutterwave API to prevent replay attacks
    const verifyRes = await fetch(`https://api.flutterwave.com/v3/transactions/${flwId}/verify`, {
      headers: { Authorization: `Bearer ${process.env.FLW_SECRET_KEY}` },
    });
    const verified = await verifyRes.json();

    if (
      verified.data.status === 'successful' &&
      verified.data.tx_ref === tx_ref &&
      verified.data.amount >= amount
    ) {
      // Update payment record
      await prisma.payment.update({
        where: { txRef: tx_ref },
        data: { status: 'SUCCESSFUL', flutterwaveRef: String(flwId) },
      });

      // Confirm booking if applicable
      const payment = await prisma.payment.findUnique({ where: { txRef: tx_ref } });
      if (payment?.bookingId) {
        await prisma.booking.update({
          where: { id: payment.bookingId },
          data: { status: 'CONFIRMED' },
        });
      }
      if (payment?.orderId) {
        await prisma.order.update({
          where: { id: payment.orderId },
          data: { status: 'PAID' },
        });
      }
    } else {
      await prisma.payment.update({
        where: { txRef: tx_ref },
        data: { status: 'FAILED' },
      });
    }

    res.sendStatus(200);
  } catch (err) {
    console.error('Webhook error:', err);
    res.sendStatus(500);
  }
};

exports.getPayment = asyncHandler(async (req, res) => {
  const payment = await prisma.payment.findUnique({ where: { id: req.params.id } });
  if (!payment) return res.status(404).json({ success: false, message: 'Payment not found' });
  res.json({ success: true, data: payment });
});
