const { PrismaClient } = require('@prisma/client');
const { asyncHandler } = require('../middleware/error.middleware');
const { getAvailableSlots } = require('../services/availability.service');
const { sendBookingConfirmation } = require('../services/email.service');
const prisma = new PrismaClient();

exports.create = asyncHandler(async (req, res) => {
  const { stylistId, serviceId, dateTime, notes } = req.body;
  const userId = req.user.id;

  // Verify stylist and service exist
  const [stylist, service] = await Promise.all([
    prisma.stylist.findUnique({ where: { id: stylistId } }),
    prisma.service.findUnique({ where: { id: serviceId } }),
  ]);
  if (!stylist) return res.status(404).json({ success: false, message: 'Stylist not found' });
  if (!service) return res.status(404).json({ success: false, message: 'Service not found' });

  // Check slot availability
  const dateStr = new Date(dateTime).toISOString().split('T')[0];
  const available = await getAvailableSlots(stylistId, dateStr, service.duration);
  const dt = new Date(dateTime);
  const slotTime = `${String(dt.getHours()).padStart(2,'0')}:${String(dt.getMinutes()).padStart(2,'0')}`;

  if (!available.includes(slotTime)) {
    return res.status(409).json({ success: false, message: 'This time slot is no longer available' });
  }

  const booking = await prisma.booking.create({
    data: { userId, stylistId, serviceId, dateTime: new Date(dateTime), notes },
    include: { service: true, stylist: true, user: { select: { name: true, email: true } } },
  });

  // Send confirmation email (non-blocking)
  sendBookingConfirmation(booking).catch(console.error);

  res.status(201).json({ success: true, message: 'Booking created', data: booking });
});

exports.getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await prisma.booking.findMany({
    where: { userId: req.user.id },
    include: { service: true, stylist: { select: { name: true, photo: true } } },
    orderBy: { dateTime: 'desc' },
  });
  res.json({ success: true, data: bookings });
});

exports.getAvailability = asyncHandler(async (req, res) => {
  const { stylistId, date, serviceId } = req.query;
  if (!stylistId || !date) {
    return res.status(400).json({ success: false, message: 'stylistId and date are required' });
  }
  let duration = 60;
  if (serviceId) {
    const svc = await prisma.service.findUnique({ where: { id: serviceId }, select: { duration: true } });
    if (svc) duration = svc.duration;
  }
  const slots = await getAvailableSlots(stylistId, date, duration);
  res.json({ success: true, data: slots });
});

exports.cancel = asyncHandler(async (req, res) => {
  const booking = await prisma.booking.findFirst({
    where: { id: req.params.id, userId: req.user.id },
  });
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
  if (booking.status === 'CANCELLED') {
    return res.status(400).json({ success: false, message: 'Booking already cancelled' });
  }
  const updated = await prisma.booking.update({
    where: { id: req.params.id },
    data: { status: 'CANCELLED' },
  });
  res.json({ success: true, data: updated });
});

exports.getAllAdmin = asyncHandler(async (req, res) => {
  const bookings = await prisma.booking.findMany({
    include: {
      user: { select: { name: true, email: true, phone: true } },
      service: { select: { name: true, price: true } },
      stylist: { select: { name: true } },
    },
    orderBy: { dateTime: 'desc' },
  });
  res.json({ success: true, data: bookings });
});

exports.updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const booking = await prisma.booking.update({
    where: { id: req.params.id },
    data: { status },
  });
  res.json({ success: true, data: booking });
});
