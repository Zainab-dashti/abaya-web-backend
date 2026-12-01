const router = require('express').Router();
const Subscriber = require('../models/Subscriber');
const { fail, wrap } = require('../middleware/auth');

router.post('/', wrap(async (req, res) => {
  if (!/^\S+@\S+\.\S+$/.test(req.body.email || '')) fail(400, 'Enter a valid email address');
  await Subscriber.updateOne({ email: req.body.email.toLowerCase() }, {}, { upsert: true });
  res.json({ message: 'You are subscribed' });
}));

module.exports = router;
