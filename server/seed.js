require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const connectDB = require('./db');

const products = [
  {
    name: 'Ethiopia Yirgacheffe',
    slug: 'ethiopia-yirgacheffe',
    tagline: 'Floral notes of jasmine and lemon zest with a tea-like finish.',
    description: 'Sourced from the birthplace of coffee, our Yirgacheffe delivers an extraordinary experience. Grown at elevations above 1,800 meters, these beans undergo a meticulous washed process that reveals a cup brimming with floral complexity. Expect bright citrus acidity, delicate jasmine aromatics, and a clean, tea-like body that lingers with notes of bergamot and raw honey.',
    price: 28.00,
    origin: 'Yirgacheffe, Ethiopia',
    roast_level: 'light',
    flavor_notes: 'Jasmine, Lemon Zest, Bergamot, Honey',
    weight_grams: 250,
    badge: 'Single Origin',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4suYruNOX-jM6kqngtAds35zqj0SzMUkdLmwEMlywNOiOmesYaNl6iNR29koReKg6HjXuvFEd_vsrV8SHM8R8OWQLWt7iYx2Ka0HOa-zns1EgBUw3C1RVdqPrW_KS5HkM2zCHNs5gEvwrrpQRiHjGLlrJ-C5V1c5nMZE_G9nsL5xhcuF4Mi4kjE1mtkxnAXrILBOh-vIX4R-iMPnfxQ0g_48zdz9B_vTzTUktDXvqb9iwpRIgZ6dEVtIaDrByKg85QagW5DQLq9g',
    rating: 4.8,
    review_count: 142
  },
  {
    name: 'Colombia Huila Rose',
    slug: 'colombia-huila-rose',
    tagline: 'Deep chocolate base with surprising top notes of wild mountain berries.',
    description: 'From the lush highlands of Huila, Colombia, these beans are a testament to the art of terroir. A natural process imparts layers of complexity — a rich, velvety chocolate foundation gives way to bursts of wild raspberry and blackberry. The finish is long and sweet, with whispers of brown sugar and toasted almond. A rare harvest, limited in quantity.',
    price: 32.00,
    origin: 'Huila, Colombia',
    roast_level: 'medium',
    flavor_notes: 'Dark Chocolate, Wild Berry, Brown Sugar, Almond',
    weight_grams: 250,
    badge: 'Rare Harvest',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFS-q0S4fOXgtZ1GJIVUMVzKTs3zWOLkXxQm4ER_4ixhxFgCUxjVfC-O6CzbhhQEzh1bFsotjcqv8QCetLxZNmiJu6TLFYSKvGzShIKbPm9P2fYcbwm14rJkJKZOlJ8iI0FCUjQtpSSX2wrrhaQAhA-LKEA5RQmrNftXpsqqbYUSKWyuyBEoNY2uR2-hVWcNP514ju9LhdW3elSCLix5hxg61S-SdjIrokwSCkapXiRMw0I0TUV68eC6lWdHsNiVtohky57n0i0lM',
    rating: 4.9,
    review_count: 87
  },
  {
    name: 'Midnight Editorial',
    slug: 'midnight-editorial',
    tagline: 'Our signature house blend. Heavy body with caramelized sugar and smoke.',
    description: 'The Midnight Editorial is our love letter to the art of the dark roast. A proprietary blend of Brazilian and Sumatran beans, slow-roasted to a deep, mahogany sheen. This is coffee for those who believe in bold statements. It delivers an intense, full-bodied cup with flavors of dark caramel, applewood smoke, and a finish reminiscent of aged leather and cedar.',
    price: 24.00,
    origin: 'Brazil & Sumatra Blend',
    roast_level: 'dark',
    flavor_notes: 'Dark Caramel, Applewood Smoke, Cedar, Leather',
    weight_grams: 250,
    badge: 'Dark Roast',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_woK-5U_CdopQ0nCCg18LJGPuMp4lqbRz9-eL9_HfAuP7RIEgWCLxe12fEgUHHsf9fxWQGVvq-Oa_T0jvRbifvGhPy-g2G_N7sdbL01AF3cpknA0UQV76-gqF7HDvaVhUZ7K5Txa8AZBn058BJ8qX8FA3kBrQISXrNyCJ_jlfgp1M64Lgu_yOu1hwlh_pLcfF0wNJP6tF4wR3SSUG0jKOT63prcss3O3oQAUd_DiTui0G3QaI0u0m_Sf_cNZZOoWgRGqWZioOjWM',
    rating: 4.7,
    review_count: 231
  },
  {
    name: 'Guatemala Antigua Reserve',
    slug: 'guatemala-antigua-reserve',
    tagline: 'Silky smooth with notes of milk chocolate and toasted walnut.',
    description: 'Grown in the volcanic soils of Antigua, Guatemala, this reserve lot captures the essence of high-altitude specialty coffee. The volcanic terroir imparts a unique mineral depth, while the meticulous honey process adds a silky sweetness. The cup is balanced and elegant — milk chocolate and toasted walnut on a bed of soft stone fruit and vanilla.',
    price: 30.00,
    origin: 'Antigua, Guatemala',
    roast_level: 'medium',
    flavor_notes: 'Milk Chocolate, Toasted Walnut, Stone Fruit, Vanilla',
    weight_grams: 250,
    badge: 'Reserve Lot',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0jUttwEv88rxFhDZY1EackBqLRUin-E0u6xP-hgs_QnVP8FmHuEDcPxIrnvv_15hgCZpq2H0bAKA1DAtzHjcQ52FLqQVI3yNfXVG4hiGYWH-qDYpuvxgLSeEnPRhGipf6ndNLf7xr5kyCRFkGeOB-IqMKTiMiimJEuVJ7wHmSrEu7xoJDiET-49mbt75AlBbaE3YpfM3f7fi5sQhFRhXP6JhmjA0e2il1BQzq9FfPbhvqIcs9v0nJgdqjxDB-P0Rff14pytT3sI8',
    rating: 4.6,
    review_count: 98
  },
  {
    name: 'Kenya AA Peaberry',
    slug: 'kenya-aa-peaberry',
    tagline: 'Bright and wine-like, with layers of blackcurrant and grapefruit.',
    description: 'The Kenya AA Peaberry is a coffee connoisseur dream. Peaberry beans — a natural mutation where a single, round bean develops inside the cherry instead of two — are prized for their concentrated flavor. Expect an electric, wine-like acidity with bold layers of blackcurrant, ruby grapefruit, and a sparkling finish of fresh tomato vine and raw cane sugar.',
    price: 36.00,
    origin: 'Nyeri, Kenya',
    roast_level: 'light',
    flavor_notes: 'Blackcurrant, Grapefruit, Tomato Vine, Cane Sugar',
    weight_grams: 200,
    badge: 'Peaberry',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4suYruNOX-jM6kqngtAds35zqj0SzMUkdLmwEMlywNOiOmesYaNl6iNR29koReKg6HjXuvFEd_vsrV8SHM8R8OWQLWt7iYx2Ka0HOa-zns1EgBUw3C1RVdqPrW_KS5HkM2zCHNs5gEvwrrpQRiHjGLlrJ-C5V1c5nMZE_G9nsL5xhcuF4Mi4kjE1mtkxnAXrILBOh-vIX4R-iMPnfxQ0g_48zdz9B_vTzTUktDXvqb9iwpRIgZ6dEVtIaDrByKg85QagW5DQLq9g',
    rating: 4.9,
    review_count: 64
  },
  {
    name: 'Sumatra Mandheling',
    slug: 'sumatra-mandheling',
    tagline: 'Earthy and full-bodied with herbal undertones and a long, spicy finish.',
    description: 'From the misty highlands of North Sumatra, Mandheling coffee is the quintessential earthy cup. Wet-hulled in the traditional Giling Basah method, these beans develop a uniquely low-acid, heavy-bodied profile. The dark, syrupy cup reveals layers of damp earth, dried herbs, dark cocoa, and a lingering finish of black pepper and clove.',
    price: 26.00,
    origin: 'North Sumatra, Indonesia',
    roast_level: 'dark',
    flavor_notes: 'Earth, Dark Cocoa, Black Pepper, Clove',
    weight_grams: 250,
    badge: 'Classic Origin',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_woK-5U_CdopQ0nCCg18LJGPuMp4lqbRz9-eL9_HfAuP7RIEgWCLxe12fEgUHHsf9fxWQGVvq-Oa_T0jvRbifvGhPy-g2G_N7sdbL01AF3cpknA0UQV76-gqF7HDvaVhUZ7K5Txa8AZBn058BJ8qX8FA3kBrQISXrNyCJ_jlfgp1M64Lgu_yOu1hwlh_pLcfF0wNJP6tF4wR3SSUG0jKOT63prcss3O3oQAUd_DiTui0G3QaI0u0m_Sf_cNZZOoWgRGqWZioOjWM',
    rating: 4.5,
    review_count: 176
  }
];

const seedDB = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('✅ Database Seeded Successfully with Mongoose!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Mongoose Seeding Failed:', err);
    process.exit(1);
  }
};

seedDB();
