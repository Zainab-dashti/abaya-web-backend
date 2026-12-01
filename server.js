require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL && process.env.CLIENT_URL !== '*' ? process.env.CLIENT_URL.split(',') : '*' }));
app.use(express.json());

// Make sure MongoDB is connected before any route runs
app.use(async (req, res, next) => {
  try { await connectDB(); next(); }
  catch (e) { res.status(500).json({ message: 'Database connection failed' }); }
});

app.get('/', (req, res) => res.json({ message: 'Noorah Abayas API is running' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/subscribers', require('./routes/subscribers'));

app.use((err, req, res, next) => {
  if (err.name === 'CastError') return res.status(404).json({ message: 'Not found' });
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

if (!process.env.VERCEL) {
  app.listen(process.env.PORT || 5000, () => console.log('API on http://localhost:' + (process.env.PORT || 5000)));
}
module.exports = app;
