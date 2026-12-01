const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { fail, wrap, protect } = require('../middleware/auth');

const send = (res, user) => res.json({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '14d' }),
  user: { id: user._id, name: user.name, email: user.email, role: user.role },
});

router.post('/register', wrap(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) fail(400, 'Name, email and a password of 6+ characters are required');
  if (await User.findOne({ email: email.toLowerCase() })) fail(400, 'An account with this email already exists');
  send(res, await User.create({ name, email, password: await bcrypt.hash(password, 10) }));
}));

router.post('/login', wrap(async (req, res) => {
  const user = await User.findOne({ email: (req.body.email || '').toLowerCase() });
  if (!user || !(await bcrypt.compare(req.body.password || '', user.password))) fail(400, 'Incorrect email or password');
  send(res, user);
}));

router.get('/me', protect, (req, res) => res.json(req.user));

module.exports = router;
