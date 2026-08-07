const { PrismaClient } = require('@prisma/client');
const { asyncHandler } = require('../middleware/error.middleware');
const { getAvailableSlots } = require('../services/availability.service');
const prisma = new PrismaClient();

exports.getAll = asyncHandler(async (req, res) => {
  const stylists = await prisma.stylist.findMany({
    where: { isActive: true },
    select: { id: true, name: true, bio: true, photo: true, specialties: true, rating: true },
  });
  res.json({ success: true, data: stylists });
});

exports.getAvailability = asyncHandler(async (req, res) => {
  const { date, serviceId } = req.query;
  if (!date) return res.status(400).json({ success: false, message: 'date is required' });

  let duration = 60;
  if (serviceId) {
    const svc = await prisma.service.findUnique({ where: { id: serviceId }, select: { duration: true } });
    if (svc) duration = svc.duration;
  }
  const slots = await getAvailableSlots(req.params.id, date, duration);
  res.json({ success: true, data: slots });
});
