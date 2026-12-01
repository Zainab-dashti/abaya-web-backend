const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { fail, wrap, protect, adminOnly } = require('../middleware/auth');

// Place an order. Prices are read from the database, never trusted from the browser.
router.post('/', protect, wrap(async (req, res) => {
  const { items, shipping } = req.body;
  if (!items?.length) fail(400, 'Your bag is empty');
  if (!shipping?.name || !shipping?.phone || !shipping?.address || !shipping?.city) fail(400, 'Please complete your delivery details');

  const lines = [];
  for (const it of items) {
    const p = await Product.findById(it.product);
    if (!p) fail(400, 'An item in your bag is no longer available');
    if (p.stock < it.qty) fail(400, `Only ${p.stock} left of ${p.name}`);
    lines.push({ product: p._id, name: p.name, price: p.price, qty: it.qty, size: it.size, color: p.colorName });
    p.stock -= it.qty;
    await p.save();
  }
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  res.status(201).json(await Order.create({ user: req.user._id, items: lines, shipping, total }));
}));

router.get('/mine', protect, wrap(async (req, res) =>
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }))));

router.get('/', protect, adminOnly, wrap(async (req, res) =>
  res.json(await Order.find().populate('user', 'name email').sort({ createdAt: -1 }))));

router.put('/:id', protect, adminOnly, wrap(async (req, res) =>
  res.json(await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }))));

module.exports = router;
