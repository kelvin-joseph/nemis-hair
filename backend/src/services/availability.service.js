const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * Generate available time slots for a stylist on a given date.
 * @param {string} stylistId
 * @param {string} dateStr - ISO date string e.g. "2026-06-15"
 * @param {number} serviceDuration - duration in minutes
 * @returns {string[]} array of available slot times "HH:MM"
 */
async function getAvailableSlots(stylistId, dateStr, serviceDuration = 60) {
  const stylist = await prisma.stylist.findUnique({ where: { id: stylistId } });
  if (!stylist) throw new Error('Stylist not found');

  const date = new Date(dateStr);
  const dayNames = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
  const dayName = dayNames[date.getDay()];

  const schedule = stylist.availability[dayName];
  if (!schedule) return []; // stylist not working this day

  const [startH, startM] = schedule.start.split(':').map(Number);
  const [endH, endM]     = schedule.end.split(':').map(Number);
  const startMins = startH * 60 + startM;
  const endMins   = endH   * 60 + endM;

  // Fetch all confirmed bookings for this stylist on this date
  const dayStart = new Date(dateStr + 'T00:00:00.000Z');
  const dayEnd   = new Date(dateStr + 'T23:59:59.999Z');

  const existingBookings = await prisma.booking.findMany({
    where: {
      stylistId,
      status: { in: ['PENDING', 'CONFIRMED'] },
      dateTime: { gte: dayStart, lte: dayEnd },
    },
    include: { service: { select: { duration: true } } },
  });

  // Build occupied ranges [startMins, endMins]
  const occupied = existingBookings.map(b => {
    const dt = new Date(b.dateTime);
    const slotStart = dt.getHours() * 60 + dt.getMinutes();
    const slotEnd   = slotStart + b.service.duration;
    return [slotStart, slotEnd];
  });

  // Generate slots at serviceDuration intervals
  const slots = [];
  const now = new Date();
  for (let t = startMins; t + serviceDuration <= endMins; t += 30) {
    // Skip past slots
    const slotDate = new Date(dateStr);
    slotDate.setHours(Math.floor(t / 60), t % 60, 0, 0);
    if (slotDate <= now) continue;

    // Check overlap with existing bookings
    const overlaps = occupied.some(([os, oe]) => t < oe && t + serviceDuration > os);
    if (!overlaps) {
      const hh = String(Math.floor(t / 60)).padStart(2, '0');
      const mm = String(t % 60).padStart(2, '0');
      slots.push(`${hh}:${mm}`);
    }
  }

  return slots;
}

module.exports = { getAvailableSlots };
