const { Schema, model } = require('mongoose');
module.exports = model('Product', new Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  color: { type: String, default: '#0E2F2C' },      // hex used for the swatch / silhouette
  colorName: { type: String, default: 'Black' },
  sizes: { type: [String], default: ['52', '54', '56', '58'] },
  image: { type: String, default: '' },              // optional image URL
  stock: { type: Number, default: 20, min: 0 },
  featured: { type: Boolean, default: false },
}, { timestamps: true }));
