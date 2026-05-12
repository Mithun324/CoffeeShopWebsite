import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../api';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Shop({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const roast = searchParams.get('roast');
    if (roast) setFilter(roast);
  }, [searchParams]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const params = {};
        if (filter !== 'all') params.roast_level = filter;
        if (sort === 'price_asc') params.sort = 'price_asc';
        else if (sort === 'price_desc') params.sort = 'price_desc';
        else if (sort === 'rating') params.sort = 'rating';

        const { data } = await fetchProducts(params);
        setProducts(data);
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [filter, sort]);

  const filters = [
    { value: 'all', label: 'All Roasts' },
    { value: 'light', label: 'Light' },
    { value: 'medium', label: 'Medium' },
    { value: 'dark', label: 'Dark' },
  ];

  const sorts = [
    { value: 'newest', label: 'Newest' },
    { value: 'price_asc', label: 'Price ↑' },
    { value: 'price_desc', label: 'Price ↓' },
    { value: 'rating', label: 'Top Rated' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="pt-28 pb-32">
      <div className="container mx-auto px-8">
        
        {/* Freshness Banner */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 bg-primary/10 border border-primary/20 rounded-lg p-6 flex items-center justify-between text-on-surface"
        >
          <div className="flex items-center space-x-4">
            <motion.span 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="material-symbols-outlined text-primary text-3xl"
            >
              local_shipping
            </motion.span>
            <div>
              <h4 className="font-headline font-bold uppercase tracking-widest text-xs mb-1 text-primary">The Freshness Guarantee</h4>
              <p className="text-sm text-on-surface-variant font-light">Every order is roasted on-demand and shipped within 24 hours to ensure peak flavor.</p>
            </div>
          </div>
          <div className="hidden md:block w-px h-10 bg-outline-variant/30" />
          <div className="hidden md:flex items-center space-x-4">
            <span className="material-symbols-outlined text-outline-variant text-3xl">military_tech</span>
            <div>
              <h4 className="font-headline font-bold uppercase tracking-widest text-xs mb-1">Ethically Sourced</h4>
              <p className="text-sm text-on-surface-variant font-light text-right">Direct-trade relationships.</p>
            </div>
          </div>
        </motion.div>

        {/* Header */}
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm uppercase tracking-[0.3em] text-primary mb-6 font-semibold"
          >
            The Complete Collection
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-headline text-on-surface mb-6"
          >
            Our <span className="italic">Beans</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-on-surface-variant max-w-2xl font-light text-lg leading-relaxed"
          >
            Each bean tells a story of its origin — from volcanic highlands to
            misty plateaus. Explore our curated selection of single-origin and
            expertly blended roasts.
          </motion.p>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16 pb-8 border-b border-outline-variant/10">
          {/* Roast Filter */}
          <div className="flex flex-wrap gap-3">
            {filters.map((f) => (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-5 py-2.5 text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded ${
                  filter === f.value
                    ? 'gradient-btn text-on-primary shadow-lg shadow-primary/20'
                    : 'ghost-border text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {f.label}
              </motion.button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-on-surface-variant uppercase tracking-widest">Sort:</span>
            <div className="flex gap-2">
              {sorts.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setSort(s.value)}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-widest transition-all duration-300 relative ${
                    sort === s.value
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {s.label}
                  {sort === s.value && (
                    <motion.div 
                      layoutId="sortUnderline"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" 
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="popLayout">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-12"
            >
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-surface-container-high p-8 rounded animate-pulse h-[500px]"
                />
              ))}
            </motion.div>
          ) : products.length === 0 ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-20 bg-surface-container-lowest rounded border border-outline-variant/10"
            >
              <span className="material-symbols-outlined text-6xl text-outline-variant mb-6 block">
                search_off
              </span>
              <p className="text-on-surface-variant text-lg font-headline italic">
                No beans match your criteria
              </p>
              <button 
                onClick={() => { setFilter('all'); setSort('newest'); }}
                className="mt-6 text-sm text-primary uppercase tracking-widest font-semibold hover:underline"
              >
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32"
            >
              {products.map((product) => (
                <motion.div key={product.id} variants={itemVariants} layout>
                  <ProductCard
                    product={product}
                    onAddToCart={onAddToCart}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Brewing Guide Section */}
        <div className="pt-24 border-t border-outline-variant/10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-primary mb-4 font-semibold">
              The Laboratory Manual
            </h2>
            <h3 className="text-4xl font-headline text-on-surface">Brewing Recommendations</h3>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "coffee_maker", title: "Pour Over (V60 / Chemex)", text: "Ideal for our Light Roasts like the Kenya AA. It highlights floral aromatics and bright acidity without muddying the body." },
              { icon: "local_cafe", title: "Espresso Machine", text: "Perfect for our Medium to Dark Roasts. The pressure extraction pulls out the syrupy caramel and chocolate notes seamlessly." },
              { icon: "blender", title: "French Press", text: "A must for Dark Roasts like the Sumatra Mandheling. Immersion brewing preserves natural oils for a robust, heavy-bodied cup." }
            ].map((guide, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -5 }}
                className="bg-surface-container-low p-8 rounded border border-outline-variant/10 text-center hover:border-primary/50 transition-colors"
              >
                <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-6">{guide.icon}</span>
                <h4 className="text-xl font-headline text-on-surface mb-3">{guide.title}</h4>
                <p className="text-sm text-on-surface-variant font-light">
                  {guide.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
