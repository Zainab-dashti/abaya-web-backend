const router = require('express').Router();
const Product = require('../models/Product');
const { fail, wrap, protect, adminOnly } = require('../middleware/auth');

router.get('/', wrap(async (req, res) => {
  const { search, category, sort, featured } = req.query;
  const q = {};
  if (search) q.name = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (category) q.category = category;
  if (featured) q.featured = true;
  const sorts = { low: { price: 1 }, high: { price: -1 }, new: { createdAt: -1 } };
  res.json(await Product.find(q).sort(sorts[sort] || { createdAt: -1 }));
}));

router.get('/:id', wrap(async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) fail(404, 'Product not found');
  res.json(p);
}));

router.post('/', protect, adminOnly, wrap(async (req, res) => res.status(201).json(await Product.create(req.body))));

router.put('/:id', protect, adminOnly, wrap(async (req, res) =>
  res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }))));

router.delete('/:id', protect, adminOnly, wrap(async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
}));

module.exports = router;
