const { PrismaClient } = require('@prisma/client');
const { asyncHandler } = require('../middleware/error.middleware');
const prisma = new PrismaClient();

exports.getCart = asyncHandler(async (req, res) => {
  const items = await prisma.cartItem.findMany({
    where: { userId: req.user.id },
    include: { product: true },
  });
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  res.json({ success: true, data: { items, total } });
});

exports.addItem = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  if (product.stock < quantity) {
    return res.status(400).json({ success: false, message: 'Insufficient stock' });
  }

  const item = await prisma.cartItem.upsert({
    where: { userId_productId: { userId: req.user.id, productId } },
    update: { quantity: { increment: quantity } },
    create: { userId: req.user.id, productId, quantity },
    include: { product: true },
  });
  res.status(201).json({ success: true, data: item });
});

exports.updateItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  if (quantity < 1) {
    await prisma.cartItem.delete({ where: { id: req.params.itemId } });
    return res.json({ success: true, message: 'Item removed' });
  }
  const item = await prisma.cartItem.update({
    where: { id: req.params.itemId },
    data: { quantity },
    include: { product: true },
  });
  res.json({ success: true, data: item });
});

exports.removeItem = asyncHandler(async (req, res) => {
  await prisma.cartItem.delete({ where: { id: req.params.itemId } });
  res.json({ success: true, message: 'Item removed from cart' });
});
