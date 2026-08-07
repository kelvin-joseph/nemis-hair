const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Admin user
  const adminHash = await bcrypt.hash('admin123456', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@nemishair.com' },
    update: {},
    create: { name: "Nemi Adeyemi", email: 'admin@nemishair.com', passwordHash: adminHash, phone: '+2348012345678', role: 'ADMIN' },
  });

  // Test customer
  const custHash = await bcrypt.hash('customer123', 12);
  await prisma.user.upsert({
    where: { email: 'test@customer.com' },
    update: {},
    create: { name: 'Adaeze Okonkwo', email: 'test@customer.com', passwordHash: custHash, phone: '+2348098765432' },
  });

  // Stylists
  const baseSchedule = {
    monday:    { start: '09:00', end: '18:00' },
    tuesday:   { start: '09:00', end: '18:00' },
    wednesday: { start: '09:00', end: '18:00' },
    thursday:  { start: '09:00', end: '18:00' },
    friday:    { start: '09:00', end: '18:00' },
    saturday:  { start: '10:00', end: '16:00' },
  };

  const stylists = await Promise.all([
    prisma.stylist.create({ data: { name: 'Nemi Adeyemi', bio: 'Founder & master colourist with 10 years of experience.', specialties: ['Balayage', 'Full Colour', 'Highlights'], availability: baseSchedule, rating: 4.9 } }),
    prisma.stylist.create({ data: { name: 'Amara Osei', bio: 'Texture and natural hair specialist.', specialties: ['Natural Styles', 'Keratin', 'Braids'], availability: baseSchedule, rating: 4.8 } }),
    prisma.stylist.create({ data: { name: 'Zara Patel', bio: 'Award-winning bridal and occasion stylist.', specialties: ['Bridal', 'Updos', 'Extensions'], availability: { ...baseSchedule, sunday: { start: '10:00', end: '15:00' } }, rating: 4.9 } }),
  ]);

  // Services
  const services = await Promise.all([
    prisma.service.create({ data: { name: 'Signature Cut', category: 'Cuts', description: 'Precision cut tailored to your face shape.', price: 8000, duration: 45 } }),
    prisma.service.create({ data: { name: 'Bob Cut', category: 'Cuts', description: 'Classic to asymmetric bobs — all styles mastered.', price: 10000, duration: 60 } }),
    prisma.service.create({ data: { name: 'Balayage', category: 'Coloring', description: 'Hand-painted highlights for a natural sun-kissed look.', price: 18000, duration: 180 } }),
    prisma.service.create({ data: { name: 'Full Colour', category: 'Coloring', description: 'Root-to-tip transformation in your dream shade.', price: 15000, duration: 150 } }),
    prisma.service.create({ data: { name: 'Keratin Treatment', category: 'Treatments', description: 'Smooth, frizz-free results lasting up to 6 months.', price: 22000, duration: 120 } }),
    prisma.service.create({ data: { name: 'Protein Treatment', category: 'Treatments', description: 'Rebuild strength and restore lustre to damaged hair.', price: 12000, duration: 90 } }),
    prisma.service.create({ data: { name: 'Blowout', category: 'Styling', description: 'Smooth, voluminous blowout for everyday glamour.', price: 5500, duration: 45 } }),
    prisma.service.create({ data: { name: 'Bridal Styling', category: 'Styling', description: 'Your big day deserves nothing but perfection.', price: 35000, duration: 150 } }),
  ]);

  // Products
  await Promise.all([
    prisma.product.create({ data: { name: 'Hydra Boost Shampoo', brand: 'Olaplex', category: 'Hair Care', description: 'Intense moisture shampoo for all hair types.', price: 4500, stock: 50, avgRating: 4.8 } }),
    prisma.product.create({ data: { name: 'Bond Repair Conditioner', brand: 'Olaplex', category: 'Hair Care', description: 'Strengthens and repairs damaged bonds.', price: 5200, stock: 40, avgRating: 4.9 } }),
    prisma.product.create({ data: { name: 'Gold Heat Protectant', brand: 'GHD', category: 'Styling', description: 'Protects hair from heat damage up to 230°C.', price: 6800, stock: 30, avgRating: 4.6 } }),
    prisma.product.create({ data: { name: 'Curl Defining Cream', brand: 'SheaMoisture', category: 'Styling', description: 'Define and enhance natural curls.', price: 3200, stock: 60, avgRating: 4.5 } }),
    prisma.product.create({ data: { name: 'Deep Moisture Mask', brand: 'Briogeo', category: 'Treatment', description: 'Weekly intensive moisture treatment.', price: 7500, stock: 25, avgRating: 4.7 } }),
    prisma.product.create({ data: { name: "Silk Press Serum", brand: "Nemi's Own", category: 'Treatment', description: 'Our signature serum for glass-smooth results.', price: 4200, stock: 35, avgRating: 5.0 } }),
    prisma.product.create({ data: { name: 'Titanium Flat Iron', brand: 'BaByliss', category: 'Tools', description: 'Professional titanium plates for flawless results.', price: 28000, stock: 15, avgRating: 4.8 } }),
    prisma.product.create({ data: { name: 'Satin Hair Bonnet', brand: "Nemi's Own", category: 'Tools', description: 'Protect your hair overnight in style.', price: 2500, stock: 80, avgRating: 4.9 } }),
  ]);

  console.log('Seed complete!');
  console.log('Admin:', admin.email, '/ password: admin123456');
}

main().catch(console.error).finally(() => prisma.$disconnect());
