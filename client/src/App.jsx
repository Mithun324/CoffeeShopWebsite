import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Subscriptions from './pages/Subscriptions';
import Origins from './pages/Origins';
import Story from './pages/Story';
import Journal from './pages/Journal';
import BrewGuides from './pages/BrewGuides';
import Contact from './pages/Contact';
import Shipping from './pages/Shipping';
import Legal from './pages/Legal';
import CartDrawer from './components/CartDrawer';
import { fetchCart, addToCart, updateCartItem, removeCartItem, clearCart } from './api';

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState({ items: [], total: 0, count: 0 });
  const location = useLocation();

  const loadCart = useCallback(async () => {
    try {
      const { data } = await fetchCart();
      setCart(data);
    } catch (err) {
      console.error('Failed to load cart:', err);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadCart();
  }, [loadCart]);

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId);
      await loadCart();
      setCartOpen(true);
    } catch (err) {
      console.error('Failed to add to cart:', err);
    }
  };

  const handleUpdateQuantity = async (itemId, quantity) => {
    try {
      await updateCartItem(itemId, quantity);
      await loadCart();
    } catch (err) {
      console.error('Failed to update cart:', err);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await removeCartItem(itemId);
      await loadCart();
    } catch (err) {
      console.error('Failed to remove from cart:', err);
    }
  };

  const handleClearCart = async () => {
    try {
      await clearCart();
      await loadCart();
    } catch (err) {
      console.error('Failed to clear cart:', err);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-body flex flex-col">
      <Navigation cartCount={cart.count} onCartClick={() => setCartOpen(true)} />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
              <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} />} />
              <Route path="/product/:slug" element={<ProductDetail onAddToCart={handleAddToCart} />} />
              <Route path="/checkout" element={<Checkout cart={cart} onClearCart={handleClearCart} />} />
              <Route path="/subscriptions" element={<Subscriptions />} />
              <Route path="/origins" element={<Origins />} />
              <Route path="/story" element={<Story />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/brew-guides" element={<BrewGuides />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/shipping" element={<Shipping />} />
              <Route path="/legal" element={<Legal />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}

export default App;
