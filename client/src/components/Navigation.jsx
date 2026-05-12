import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation({ cartCount = 0, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/shop', label: 'Our Beans' },
    { to: '/origins', label: 'Origins' },
    { to: '/subscriptions', label: 'Subscriptions' },
    { to: '/story', label: 'Our Story' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 w-full z-50 flex justify-between items-center px-8 py-5 transition-all duration-500 ${
          scrolled
            ? 'glass-nav shadow-2xl shadow-surface-container-lowest/50'
            : 'bg-transparent'
        }`}
      >
        <Link
          to="/"
          className="text-2xl font-headline font-bold text-primary-fixed-dim uppercase tracking-tighter"
        >
          The Artisan Editorial
        </Link>

        <div className="hidden md:flex items-center space-x-10 font-headline italic tracking-wide">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-on-surface-variant font-light hover:text-primary transition-all duration-400 text-sm relative group"
            >
              {link.label}
              <motion.span 
                className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full"
              />
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onCartClick}
            className="relative text-primary hover:text-primary-fixed transition-all duration-500"
            aria-label="Open cart"
          >
            <span className="material-symbols-outlined text-3xl">shopping_bag</span>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-on-primary text-[10px] font-bold rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-primary"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-2xl flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.2 }}
              >
                <Link
                  to={link.to}
                  className="text-3xl font-headline italic text-on-surface hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
