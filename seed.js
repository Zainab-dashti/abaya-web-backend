// Run once:  npm run seed   (adds sample abayas + your admin account)
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Product = require('./models/Product');
const User = require('./models/User');

const d = 'Fluid, lightweight fabric with a relaxed drape and generous sleeves. Soft to the touch and easy to wear all day.';
const products = [
  { name: 'Safa Crepe Abaya', price: 12900, category: 'Everyday', color: '#14211F', colorName: 'Ink black', featured: true },
  { name: 'Noor Open Front Abaya', price: 14500, category: 'Open Front', color: '#0E2F2C', colorName: 'Deep jade', featured: true },
  { name: 'Layla Butterfly Abaya', price: 16800, category: 'Butterfly', color: '#6B4A5E', colorName: 'Plum', featured: true },
  { name: 'Mariam Satin Silk Abaya', price: 21500, category: 'Occasion', color: '#B89B5E', colorName: 'Champagne', featured: true },
  { name: 'Hana Nida Closed Abaya', price: 11500, category: 'Closed', color: '#3B4A5A', colorName: 'Slate blue' },
  { name: 'Amal Embroidered Abaya', price: 24900, category: 'Occasion', color: '#1B1B2F', colorName: 'Midnight' },
  { name: 'Zahra Linen Open Abaya', price: 13200, category: 'Open Front', color: '#9A8F7C', colorName: 'Stone' },
  { name: 'Yasmin Everyday Abaya', price: 9900, category: 'Everyday', color: '#4F5D4A', colorName: 'Olive' },
].map((p) => ({ description: d, stock: 25, ...p }));

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany();
  await Product.insertMany(products);
  const email = process.env.ADMIN_EMAIL.toLowerCase();
  if (!(await User.findOne({ email }))) {
    await User.create({ name: 'Admin', email, password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10), role: 'admin' });
  }
  console.log('Seeded products and admin user:', email);
  process.exit();
})();
