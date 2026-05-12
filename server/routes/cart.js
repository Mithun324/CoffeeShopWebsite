const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

// GET /api/cart — get cart items for a session
router.get('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || 'default';
    const items = await CartItem.find({ session_id: sessionId }).populate('product');
    
    // Format to match frontend structure
    const formattedItems = items.filter(item => item.product).map(item => ({
      id: item._id,
      quantity: item.quantity,
      product_id: item.product._id,
      name: item.product.name,
      slug: item.product.slug,
      price: item.product.price,
      image_url: item.product.image_url,
      weight_grams: item.product.weight_grams,
      roast_level: item.product.roast_level
    }));

    const total = formattedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    res.json({ items: formattedItems, total: parseFloat(total.toFixed(2)), count: formattedItems.length });
  } catch (err) {
    console.error('Error fetching cart:', err);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// POST /api/cart — add item to cart
router.post('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || 'default';
    const { product_id, quantity = 1 } = req.body;

    if (!product_id) {
      return res.status(400).json({ error: 'product_id is required' });
    }

    // Check if item already exists in cart for this session
    let cartItem = await CartItem.findOne({ session_id: sessionId, product: product_id });

    if (cartItem) {
      // Update quantity
      cartItem.quantity += parseInt(quantity);
      await cartItem.save();
    } else {
      // Insert new item
      cartItem = new CartItem({
        session_id: sessionId,
        product: product_id,
        quantity: parseInt(quantity)
      });
      await cartItem.save();
    }

    res.json({ message: 'Item added to cart' });
  } catch (err) {
    console.error('Error adding to cart:', err);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// PUT /api/cart/:id — update cart item quantity
router.put('/:id', async (req, res) => {
  try {
    const { quantity } = req.body;
    if (quantity <= 0) {
      await CartItem.findByIdAndDelete(req.params.id);
    } else {
      await CartItem.findByIdAndUpdate(req.params.id, { quantity: parseInt(quantity) });
    }
    res.json({ message: 'Cart updated' });
  } catch (err) {
    console.error('Error updating cart:', err);
    res.status(500).json({ error: 'Failed to update cart' });
  }
});

// DELETE /api/cart/clear — empty cart for a session (e.g., after checkout)
router.delete('/clear', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || 'default';
    await CartItem.deleteMany({ session_id: sessionId });
    res.json({ message: 'Cart cleared successfully' });
  } catch (err) {
    console.error('Error clearing cart:', err);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

// DELETE /api/cart/:id — remove item from cart
router.delete('/:id', async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item removed from cart' });
  } catch (err) {
    console.error('Error removing from cart:', err);
    res.status(500).json({ error: 'Failed to remove from cart' });
  }
});

module.exports = router;
