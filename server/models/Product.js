const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  tagline: String,
  description: String,
  price: { type: Number, required: true },
  origin: String,
  roast_level: { type: String, enum: ['light', 'medium', 'dark'], default: 'medium' },
  flavor_notes: String,
  weight_grams: { type: Number, default: 250 },
  badge: String,
  image_url: String,
  rating: { type: Number, default: 4.5 },
  review_count: { type: Number, default: 0 },
  in_stock: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
