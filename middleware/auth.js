const jwt = require('jsonwebtoken');
const User = require('../models/User');

const fail = (status, message) => { const e = new Error(message); e.status = status; throw e; };
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const protect = wrap(async (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  if (!token) fail(401, 'Please log in first');
  let id;
  try { id = jwt.verify(token, process.env.JWT_SECRET).id; } catch { fail(401, 'Session expired, please log in again'); }
  req.user = await User.findById(id).select('-password');
  if (!req.user) fail(401, 'Account not found');
  next();
});

const adminOnly = (req, res, next) =>
  req.user?.role === 'admin' ? next() : res.status(403).json({ message: 'Admins only' });

module.exports = { fail, wrap, protect, adminOnly };
