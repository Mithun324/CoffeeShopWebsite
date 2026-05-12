const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  session_id: { type: String, required: true, index: true },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, default: 1, min: 1 }
}, { timestamps: true });

module.exports = mongoose.model('CartItem', cartItemSchema);
