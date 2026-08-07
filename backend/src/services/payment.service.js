// src/services/payment.service.js
const { v4: uuidv4 } = require('uuid');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const FLW_SECRET_KEY = process.env.FLW_SECRET_KEY;
const FLW_BASE_URL = 'https://api.flutterwave.com/v3';

/**
 * Generate a unique transaction reference
 */
const generateTxRef = () => `NH-${Date.now()}-${uuidv4().split('-')[0].toUpperCase()}`;

/**
 * Initiate a Flutterwave payment
 */
async function initiatePayment({ userId, amount, currency = 'NGN', bookingId, orderId, customerName, customerEmail, customerPhone, redirectUrl }) {
  const txRef = generateTxRef();

  // Create payment record in DB
  const payment = await prisma.payment.create({
    data: {
      userId,
      bookingId: bookingId || null,
      orderId: orderId || null,
      amount,
      currency,
      method: 'card', // updated later via webhook
      txRef,
      status: 'PENDING',
    },
  });

  // Determine meta
  const meta = bookingId ? { bookingId } : orderId ? { orderId } : {};

  // Call Flutterwave to create a hosted payment link
  const response = await fetch(`${FLW_BASE_URL}/payments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${FLW_SECRET_KEY}`,
    },
    body: JSON.stringify({
      tx_ref: txRef,
      amount,
      currency,
      redirect_url: redirectUrl || `${process.env.CLIENT_URL}/payment/callback`,
      meta,
      customer: {
        email: customerEmail,
        phonenumber: customerPhone,
        name: customerName,
      },
      customizations: {
        title: "NEMI'S HAIR",
        description: bookingId ? 'Appointment booking payment' : 'Product order payment',
        logo: 'https://res.cloudinary.com/demo/image/upload/v1/nemishair/logo.png',
      },
      payment_options: 'card,banktransfer,ussd',
    }),
  });

  const flwData = await response.json();

  if (flwData.status !== 'success') {
    throw new Error(flwData.message || 'Failed to initiate payment');
  }

  return {
    paymentId: payment.id,
    txRef,
    paymentLink: flwData.data.link,
    // Also return inline config for FlutterwaveCheckout modal
    inlineConfig: {
      public_key: process.env.FLW_PUBLIC_KEY,
      tx_ref: txRef,
      amount,
      currency,
      payment_options: 'card,banktransfer,ussd',
      customer: { email: customerEmail, phone_number: customerPhone, name: customerName },
      customizations: {
        title: "NEMI'S HAIR",
        description: bookingId ? 'Appointment booking' : 'Product order',
      },
      meta,
    },
  };
}

/**
 * Verify a Flutterwave transaction by ID
 */
async function verifyTransaction(transactionId) {
  const response = await fetch(`${FLW_BASE_URL}/transactions/${transactionId}/verify`, {
    headers: { Authorization: `Bearer ${FLW_SECRET_KEY}` },
  });
  return await response.json();
}

/**
 * Handle Flutterwave webhook
 * Must verify FLW-Signature header against FLW_SECRET_HASH
 */
async function handleWebhook(rawBody, signature) {
  // Verify webhook signature
  if (signature !== process.env.FLW_SECRET_HASH) {
    throw new Error('Invalid webhook signature');
  }

  const payload = typeof rawBody === 'string' ? JSON.parse(rawBody) : JSON.parse(rawBody.toString());

  if (payload.event !== 'charge.completed') {
    return { handled: false, reason: 'Event not relevant' };
  }

  const { tx_ref, id: flutterwaveRef, status, amount, currency } = payload.data;

  // Re-verify with Flutterwave API (don't trust webhook data alone)
  const verification = await verifyTransaction(flutterwaveRef);
  if (!verification || verification.data?.status !== 'successful') {
    return { handled: false, reason: 'Transaction verification failed' };
  }

  // Find our payment record
  const payment = await prisma.payment.findUnique({ where: { txRef: tx_ref } });
  if (!payment) return { handled: false, reason: 'Payment record not found' };

  // Verify amount matches (important anti-fraud check)
  if (Math.abs(payment.amount - amount) > 1) {
    console.error(`Amount mismatch: expected ${payment.amount}, got ${amount} for txRef ${tx_ref}`);
    return { handled: false, reason: 'Amount mismatch' };
  }

  // Update payment record
  await prisma.payment.update({
    where: { txRef: tx_ref },
    data: {
      status: 'SUCCESS',
      flutterwaveRef: String(flutterwaveRef),
      method: payload.data.payment_type || 'card',
    },
  });

  // Confirm associated booking if present
  if (payment.bookingId) {
    await prisma.booking.update({
      where: { id: payment.bookingId },
      data: { status: 'CONFIRMED' },
    });
  }

  // Update associated order if present
  if (payment.orderId) {
    await prisma.order.update({
      where: { id: payment.orderId },
      data: { status: 'PAID' },
    });
  }

  return { handled: true, paymentId: payment.id, bookingId: payment.bookingId, orderId: payment.orderId };
}

module.exports = { initiatePayment, verifyTransaction, handleWebhook, generateTxRef };
