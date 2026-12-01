const { Schema, model } = require('mongoose');
module.exports = model('Order', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: Schema.Types.ObjectId, ref: 'Product' },
    name: String, price: Number, qty: Number, size: String, color: String,
  }],
  shipping: { name: String, phone: String, address: String, city: String },
  paymentMethod: { type: String, default: 'Cash on delivery' },
  total: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'], default: 'Pending' },
}, { timestamps: true }));
