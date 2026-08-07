const { PrismaClient } = require('@prisma/client');
const { asyncHandler } = require('../middleware/error.middleware');
const prisma = new PrismaClient();

exports.create = asyncHandler(async (req, res) => {
  const { serviceId, productId, rating, comment } = req.body;
  const review = await prisma.review.create({
    data: { userId: req.user.id, serviceId, productId, rating: parseInt(rating), comment },
    include: { user: { select: { name: true } } },
  });

  // Update product avgRating if applicable
  if (productId) {
    const agg = await prisma.review.aggregate({
      where: { productId },
      _avg: { rating: true },
    });
    await prisma.product.update({
      where: { id: productId },
      data: { avgRating: agg._avg.rating || 0 },
    });
  }

  res.status(201).json({ success: true, data: review });
});

exports.getAll = asyncHandler(async (req, res) => {
  const { serviceId, productId, rating, sort } = req.query;

  const where = {
    ...(serviceId && { serviceId }),
    ...(productId && { productId }),
    ...(rating && { rating: { gte: parseInt(rating) } }),
  };

  const orderBy = sort === 'rating' ? { rating: 'desc' } : { createdAt: 'desc' };

  const reviews = await prisma.review.findMany({
    where,
    orderBy,
    include: {
      user: { select: { name: true } },
      service: { select: { name: true, category: true } },
    },
  });
  res.json({ success: true, data: reviews });
});

exports.remove = asyncHandler(async (req, res) => {
  const review = await prisma.review.findUnique({ where: { id: req.params.id } });
  if (!review) return res.status(404).json({ success: false, message: 'Review not found' });

  // Allow owner or admin
  if (review.userId !== req.user.id && req.user.role !== 'ADMIN') {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }
  await prisma.review.delete({ where: { id: req.params.id } });
  res.json({ success: true, message: 'Review deleted' });
});
