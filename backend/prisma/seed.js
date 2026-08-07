// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Admin user
  const adminHash = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@nemishair.com' },
    update: {},
    create: {
      name: 'Nemi Adeyemi',
      email: 'admin@nemishair.com',
      passwordHash: adminHash,
      phone: '+2348012345678',
      role: 'ADMIN',
    },
  });

  // Test customer
  const custHash = await bcrypt.hash('customer123', 12);
  await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      name: 'Chidinma Okonkwo',
      email: 'test@example.com',
      passwordHash: custHash,
      phone: '+2348098765432',
      role: 'CUSTOMER',
    },
  });

  // Stylists
  const stylists = await Promise.all([
    prisma.stylist.upsert({
      where: { id: 'stylist-1' },
      update: {},
      create: {
        id: 'stylist-1',
        name: 'Nemi Adeyemi',
        bio: 'Founder & lead colourist with 10+ years turning hair dreams into reality.',
        photo: 'https://res.cloudinary.com/demo/image/upload/v1/stylists/nemi.jpg',
        specialties: ['Balayage', 'Colour Correction', 'Highlights'],
        availability: {
          monday:    { start: '09:00', end: '18:00' },
          tuesday:   { start: '09:00', end: '18:00' },
          wednesday: { start: '09:00', end: '18:00' },
          thursday:  { start: '09:00', end: '18:00' },
          friday:    { start: '09:00', end: '18:00' },
          saturday:  { start: '10:00', end: '16:00' },
        },
        rating: 4.9,
      },
    }),
    prisma.stylist.upsert({
      where: { id: 'stylist-2' },
      update: {},
      create: {
        id: 'stylist-2',
        name: 'Amara Osei',
        bio: 'Texture specialist and natural hair expert. 7 years of experience.',
        photo: 'https://res.cloudinary.com/demo/image/upload/v1/stylists/amara.jpg',
        specialties: ['Natural Hair', 'Knotless Braids', 'Locs'],
        availability: {
          monday:    { start: '10:00', end: '19:00' },
          tuesday:   { start: '10:00', end: '19:00' },
          wednesday: null,
          thursday:  { start: '10:00', end: '19:00' },
          friday:    { start: '10:00', end: '19:00' },
          saturday:  { start: '09:00', end: '17:00' },
        },
        rating: 4.8,
      },
    }),
    prisma.stylist.upsert({
      where: { id: 'stylist-3' },
      update: {},
      create: {
        id: 'stylist-3',
        name: 'Zara Patel',
        bio: 'Bridal styling queen. Featured in Thisday Style, Vogue Africa.',
        photo: 'https://res.cloudinary.com/demo/image/upload/v1/stylists/zara.jpg',
        specialties: ['Bridal', 'Updos', 'Extensions'],
        availability: {
          tuesday:   { start: '09:00', end: '18:00' },
          wednesday: { start: '09:00', end: '18:00' },
          thursday:  { start: '09:00', end: '18:00' },
          friday:    { start: '09:00', end: '18:00' },
          saturday:  { start: '08:00', end: '18:00' },
        },
        rating: 5.0,
      },
    }),
  ]);

  // Services
  const services = await Promise.all([
    prisma.service.upsert({ where:{id:'svc-1'}, update:{}, create:{id:'svc-1',name:'Signature Cut',category:'Cuts',description:'Precision cut tailored to your face shape and lifestyle.',price:8000,duration:45}}),
    prisma.service.upsert({ where:{id:'svc-2'}, update:{}, create:{id:'svc-2',name:'Bob Cut',category:'Cuts',description:'From classic to asymmetric — we nail every bob.',price:10000,duration:60}}),
    prisma.service.upsert({ where:{id:'svc-3'}, update:{}, create:{id:'svc-3',name:'Balayage',category:'Coloring',description:'Hand-painted highlights for a natural sun-kissed look.',price:18000,duration:180}}),
    prisma.service.upsert({ where:{id:'svc-4'}, update:{}, create:{id:'svc-4',name:'Full Colour',category:'Coloring',description:'Complete root-to-tip transformation in your dream shade.',price:15000,duration:150}}),
    prisma.service.upsert({ where:{id:'svc-5'}, update:{}, create:{id:'svc-5',name:'Keratin Treatment',category:'Treatments',description:'Smooth frizz-free results lasting up to 6 months.',price:22000,duration:120}}),
    prisma.service.upsert({ where:{id:'svc-6'}, update:{}, create:{id:'svc-6',name:'Protein Treatment',category:'Treatments',description:'Rebuild strength and restore lustre to damaged hair.',price:12000,duration:90}}),
    prisma.service.upsert({ where:{id:'svc-7'}, update:{}, create:{id:'svc-7',name:'Bridal Styling',category:'Styling',description:'Your big day deserves nothing but perfection.',price:35000,duration:150}}),
    prisma.service.upsert({ where:{id:'svc-8'}, update:{}, create:{id:'svc-8',name:'Blowout',category:'Styling',description:'Smooth, voluminous blowout for everyday glamour.',price:5500,duration:45}}),
  ]);

  // Products
  await Promise.all([
    prisma.product.upsert({ where:{id:'prod-1'}, update:{}, create:{id:'prod-1',name:'Hydra Boost Shampoo',brand:'Olaplex',category:'Hair Care',description:'Sulfate-free shampoo that repairs and hydrates from root to tip.',price:4500,stock:50,images:[]}}),
    prisma.product.upsert({ where:{id:'prod-2'}, update:{}, create:{id:'prod-2',name:'Bond Repair Conditioner',brand:'Olaplex',category:'Hair Care',description:'Deep conditioning treatment that rebuilds broken bonds.',price:5200,stock:45,images:[]}}),
    prisma.product.upsert({ where:{id:'prod-3'}, update:{}, create:{id:'prod-3',name:'Gold Heat Protectant',brand:'GHD',category:'Styling',description:'Protects up to 230°C while adding mirror-like shine.',price:6800,stock:30,images:[]}}),
    prisma.product.upsert({ where:{id:'prod-4'}, update:{}, create:{id:'prod-4',name:'Curl Defining Cream',brand:'SheaMoisture',category:'Styling',description:'Hold, hydration, and frizz control for natural curls.',price:3200,stock:60,images:[]}}),
    prisma.product.upsert({ where:{id:'prod-5'}, update:{}, create:{id:'prod-5',name:'Deep Moisture Mask',brand:'Briogeo',category:'Treatment',description:'Intense weekly treatment for dry, damaged strands.',price:7500,stock:25,images:[]}}),
    prisma.product.upsert({ where:{id:'prod-6'}, update:{}, create:{id:'prod-6',name:'Silk Press Serum',brand:"Nemi's Own",category:'Treatment',description:'Our signature serum for silky, glass-smooth press results.',price:4200,stock:40,images:[]}}),
    prisma.product.upsert({ where:{id:'prod-7'}, update:{}, create:{id:'prod-7',name:'Titanium Flat Iron',brand:'BaByliss',category:'Tools',description:'Professional-grade titanium plates for flawless styling.',price:28000,stock:15,images:[]}}),
    prisma.product.upsert({ where:{id:'prod-8'}, update:{}, create:{id:'prod-8',name:'Satin Hair Bonnet',brand:"Nemi's Own",category:'Tools',description:'Luxurious satin bonnet to protect styles overnight.',price:2500,stock:80,images:[]}}),
  ]);

  console.log('✅ Seed complete');
  console.log('   Admin:', admin.email, '/ password: admin123');
  console.log('   Customer: test@example.com / password: customer123');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
