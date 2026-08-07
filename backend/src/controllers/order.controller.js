const { PrismaClient } = require('@prisma/client');
const { asyncHandler } = require('../middleware/error.middleware');
const prisma = new PrismaClient();

exports.createOrder = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  // Fetch cart
  const cartItems = await prisma.cartItem.findMany({
    where: { userId },
    include: { product: true },
  });
  if (!cartItems.length) {
    return res.status(400).json({ success: false, message: 'Cart is empty' });
  }

  // Check stock
  for (const item of cartItems) {
    if (item.product.stock < item.quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for ${item.product.name}`,
      });
    }
  }

  const totalAmount = cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  // Create order + decrement stock in a transaction
  const order = await prisma.$transaction(async (tx) => {
    const newOrder = await tx.order.create({
      data: {
        userId,
        totalAmount,
        items: {
          create: cartItems.map(i => ({
            productId: i.productId,
            quantity: i.quantity,
            price: i.product.price,
          })),
        },
      },
      include: { items: { include: { product: true } } },
    });

    // Decrement stock
    for (const item of cartItems) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    // Clear cart
    await tx.cartItem.deleteMany({ where: { userId } });
    return newOrder;
  });

  res.status(201).json({ success: true, data: order });
});

exports.getMyOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user.id },
    include: { items: { include: { product: { select: { name: true, images: true } } } }, payment: true },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ success: true, data: orders });
});
