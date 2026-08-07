const { PrismaClient } = require('@prisma/client');
const { asyncHandler } = require('../middleware/error.middleware');
const prisma = new PrismaClient();

exports.getAll = asyncHandler(async (req, res) => {
  const { category, brand, minPrice, maxPrice, rating, sort, search } = req.query;

  const where = {
    isActive: true,
    ...(category && { category }),
    ...(brand && { brand }),
    ...(minPrice || maxPrice ? {
      price: {
        ...(minPrice && { gte: parseFloat(minPrice) }),
        ...(maxPrice && { lte: parseFloat(maxPrice) }),
      },
    } : {}),
    ...(rating && { avgRating: { gte: parseFloat(rating) } }),
    ...(search && {
      OR: [
        { name: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ],
    }),
  };

  const orderBy = sort === 'price-asc'  ? { price: 'asc' }
    : sort === 'price-desc' ? { price: 'desc' }
    : sort === 'rating'     ? { avgRating: 'desc' }
    : sort === 'newest'     ? { createdAt: 'desc' }
    : { createdAt: 'asc' };

  const products = await prisma.product.findMany({ where, orderBy });
  res.json({ success: true, data: products });
});

exports.getOne = asyncHandler(async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id },
    include: { reviews: { include: { user: { select: { name: true } } } } },
  });
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  res.json({ success: true, data: product });
});

exports.create = asyncHandler(async (req, res) => {
  const product = await prisma.product.create({ data: req.body });
  res.status(201).json({ success: true, data: product });
});

exports.update = asyncHandler(async (req, res) => {
  const product = await prisma.product.update({ where: { id: req.params.id }, data: req.body });
  res.json({ success: true, data: product });
});

exports.remove = asyncHandler(async (req, res) => {
  await prisma.product.update({ where: { id: req.params.id }, data: { isActive: false } });
  res.json({ success: true, message: 'Product deactivated' });
});
