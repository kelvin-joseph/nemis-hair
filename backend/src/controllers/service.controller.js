const { PrismaClient } = require('@prisma/client');
const { asyncHandler } = require('../middleware/error.middleware');
const prisma = new PrismaClient();

exports.getAll = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const services = await prisma.service.findMany({
    where: { isActive: true, ...(category && { category }) },
    orderBy: { createdAt: 'asc' },
  });
  res.json({ success: true, data: services });
});

exports.getOne = asyncHandler(async (req, res) => {
  const service = await prisma.service.findUnique({ where: { id: req.params.id } });
  if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
  res.json({ success: true, data: service });
});

exports.create = asyncHandler(async (req, res) => {
  const service = await prisma.service.create({ data: req.body });
  res.status(201).json({ success: true, data: service });
});

exports.update = asyncHandler(async (req, res) => {
  const service = await prisma.service.update({ where: { id: req.params.id }, data: req.body });
  res.json({ success: true, data: service });
});

exports.remove = asyncHandler(async (req, res) => {
  await prisma.service.update({ where: { id: req.params.id }, data: { isActive: false } });
  res.json({ success: true, message: 'Service deactivated' });
});
