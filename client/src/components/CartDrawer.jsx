import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem }) {
  const navigate = useNavigate();

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-surface-container shadow-2xl shadow-black/40 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-outline-variant/15">
              <h2 className="text-xl font-headline text-on-surface">Your Cart</h2>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all duration-300"
                aria-label="Close cart"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6">
              {cart.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <span className="material-symbols-outlined text-6xl text-outline-variant mb-6">
                    shopping_bag
                  </span>
                  <p className="text-on-surface-variant text-lg font-headline italic mb-2">
                    Your cart is empty
                  </p>
                  <p className="text-outline text-sm">
                    Discover our curated beans and start your ritual.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.items.map((item) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={item.id} 
                      className="flex gap-4 pb-6 border-b border-outline-variant/10"
                    >
                      {/* Thumbnail */}
                      <div className="w-20 h-20 bg-surface-container-high rounded overflow-hidden flex-shrink-0">
                        {item.image_url && (
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-headline text-on-surface text-sm mb-1 truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs text-on-surface-variant mb-3">
                          {item.weight_grams}g · {item.roast_level}
                        </p>

                        {/* Quantity controls */}
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-full ghost-border flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors text-xs"
                          >
                            <span className="material-symbols-outlined text-base">remove</span>
                          </button>
                          <span className="text-on-surface text-sm font-medium w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-full ghost-border flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors text-xs"
                          >
                            <span className="material-symbols-outlined text-base">add</span>
                          </button>
                        </div>
                      </div>

                      {/* Price & Remove */}
                      <div className="flex flex-col items-end justify-between">
                        <span className="text-primary font-headline text-sm">
                          ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-outline-variant hover:text-error transition-colors"
                          aria-label={`Remove ${item.name}`}
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.items.length > 0 && (
              <div className="px-8 py-6 border-t border-outline-variant/15 bg-surface-container-low">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-on-surface-variant uppercase text-xs tracking-widest">
                    Subtotal
                  </span>
                  <span className="text-2xl font-headline text-primary">
                    ${cart.total.toFixed(2)}
                  </span>
                </div>
                <button 
                  onClick={() => {
                    onClose();
                    navigate('/checkout');
                  }}
                  className="w-full py-4 gradient-btn text-on-primary font-semibold uppercase tracking-widest text-sm rounded transition-all duration-300"
                >
                  Proceed to Checkout
                </button>
                <p className="text-center text-[10px] text-outline mt-4 tracking-widest uppercase">
                  Shipping calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
