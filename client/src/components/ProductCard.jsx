import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const roastDots = {
  light: 1,
  medium: 2,
  dark: 3,
};

export default function ProductCard({ product, onAddToCart }) {
  const dots = roastDots[product.roast_level] || 2;

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group relative bg-surface-container-high p-8 flex flex-col h-full tonal-shift hover:bg-surface-container-highest shadow-xl shadow-black/10 hover:shadow-black/30"
    >
      {/* Image Area */}
      <Link
        to={`/product/${product.slug}`}
        className="relative w-full aspect-square mb-10 overflow-hidden bg-gradient-to-tr from-surface to-surface-container flex items-center justify-center block"
      >
        {product.image_url && (
          <motion.img
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
        {product.badge && (
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute top-6 left-6 px-3 py-1 bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest"
          >
            {product.badge}
          </motion.div>
        )}
      </Link>

      {/* Content */}
      <div className="flex-grow">
        {/* Roast Level Dots */}
        <div className="flex space-x-1 mb-4">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{
                scale: i <= dots ? [1, 1.2, 1] : 1,
              }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`w-2 h-2 rounded-full ${
                i <= dots ? 'bg-primary' : 'bg-primary/30'
              }`}
            />
          ))}
        </div>

        <Link to={`/product/${product.slug}`}>
          <h4 className="text-2xl font-headline text-on-surface mb-3 group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h4>
        </Link>
        <p className="text-sm text-on-surface-variant font-light leading-relaxed mb-6">
          {product.tagline}
        </p>
      </div>

      {/* Price & Add */}
      <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
        <div className="text-2xl font-headline text-primary">
          ${parseFloat(product.price).toFixed(2)}
        </div>
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onAddToCart(product.id)}
          className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center ghost-border text-on-surface transition-all duration-300"
          aria-label={`Add ${product.name} to cart`}
        >
          <span className="material-symbols-outlined">add</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
