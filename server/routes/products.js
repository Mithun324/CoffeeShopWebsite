const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products — all products with optional filters
router.get('/', async (req, res) => {
  try {
    const { roast_level, sort, search } = req.query;
    let filter = {};

    if (roast_level && roast_level !== 'all') {
      filter.roast_level = roast_level;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { origin: { $regex: search, $options: 'i' } }
      ];
    }

    let query = Product.find(filter);

    if (sort === 'price_asc') {
      query = query.sort({ price: 1 });
    } else if (sort === 'price_desc') {
      query = query.sort({ price: -1 });
    } else if (sort === 'rating') {
      query = query.sort({ rating: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const products = await query.exec();
    
    // Convert _id to id to maintain frontend compatibility
    const mappedProducts = products.map(p => {
      const doc = p.toObject();
      doc.id = doc._id;
      return doc;
    });

    res.json(mappedProducts);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/products/:slug — single product by slug
router.get('/:slug', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    const doc = product.toObject();
    doc.id = doc._id;
    res.json(doc);
  } catch (err) {
    console.error('Error fetching product:', err);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

module.exports = router;
