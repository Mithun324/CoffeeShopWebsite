import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../api';

export default function Home({ onAddToCart }) {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Mouse interaction for Hero
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchProducts();
        setFeatured(data.slice(0, 3));
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <>
      {/* ===== Hero Section ===== */}
      <main 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative min-h-screen pt-24 flex items-center overflow-hidden perspective-1000"
      >
        <div className="container mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-10 z-10"
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center px-4 py-1.5 bg-surface-container-high rounded-full ghost-border"
            >
              <span className="w-2 h-2 rounded-full bg-primary mr-3 animate-pulse" />
              <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant font-semibold">
                Small Batch
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-8xl font-headline font-bold leading-tight tracking-tight text-on-surface"
            >
              Freshly <br />
              <span className="italic font-normal text-primary">Roasted</span>, Daily
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-on-surface-variant max-w-lg font-light leading-relaxed"
            >
              Elevating your morning ritual with meticulously sourced single-origin
              beans, roasted with editorial precision in the heart of the city.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-6 pt-4"
            >
              <Link
                to="/shop"
                className="px-10 py-5 gradient-btn text-on-primary font-semibold rounded-lg transition-all duration-300 uppercase tracking-widest text-sm"
              >
                Shop Collection
              </Link>
              <Link to="/story" className="px-10 py-5 ghost-border text-on-surface hover:bg-surface-container transition-colors duration-300 uppercase tracking-widest text-sm text-center flex items-center justify-center">
                Our Story
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-3 gap-8 pt-12 border-t border-outline-variant/10"
            >
              {[
                { value: '100%', label: 'Traceable Arabica' },
                { value: '24h', label: 'Roast-to-Ship' },
                { value: '4.9/5', label: 'Reader Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-headline text-primary font-bold">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-tighter text-on-surface-variant mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Visual - Interactive Spline-like Section */}
          <div className="relative flex justify-center items-center h-[600px] pointer-events-none">
            <motion.div 
              style={{
                rotateX,
                rotateY,
                translateX,
                translateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full max-w-lg aspect-[4/5] group"
            >
              {/* Background Glow */}
              <motion.div 
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-primary/30 rounded-full blur-[120px]" 
              />
              
              {/* Main Image Container */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-full overflow-hidden rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] ghost-border"
              >
                <img
                  alt="Artisan Roastery"
                  className="w-full h-full object-cover"
                  src="/hero-premium.png"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                
                {/* Floating "Premium" Badge */}
                <motion.div 
                  style={{ translateZ: 50 }}
                  className="absolute bottom-8 left-8 bg-surface-container-highest/90 backdrop-blur-md px-4 py-2 rounded ghost-border"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">The Roastery Laboratory</p>
                  <p className="text-xs italic text-on-surface-variant">Batch No. 042 / Edition 2026</p>
                </motion.div>
              </motion.div>

              {/* Floating Decorative Elements */}
              <motion.div 
                style={{ translateZ: 100, x: 40, y: -40 }}
                className="absolute -top-10 -right-10 w-32 h-32 border border-primary/20 rounded-full backdrop-blur-sm hidden md:block"
              />
              <motion.div 
                style={{ translateZ: 80, x: -30, y: 50 }}
                className="absolute -bottom-5 -left-5 w-20 h-20 bg-primary/10 rounded-full blur-xl hidden md:block"
              />
            </motion.div>
          </div>
        </div>
      </main>

      {/* ===== Featured Products ===== */}
      <section className="bg-surface-container-low py-32">
        <div className="container mx-auto px-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row justify-between items-end mb-20"
          >
            <div className="max-w-xl">
              <h2 className="text-sm uppercase tracking-[0.3em] text-primary mb-6 font-semibold">
                The Curated Series
              </h2>
              <h3 className="text-4xl md:text-6xl font-headline text-on-surface">
                This Month's <span className="italic">Featured</span> Editions
              </h3>
            </div>
            <div className="mt-8 md:mt-0">
              <Link
                to="/shop"
                className="group inline-flex items-center text-on-surface-variant hover:text-primary transition-colors duration-300"
              >
                View Complete Catalog
                <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-2">
                  arrow_forward
                </span>
              </Link>
            </div>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-surface-container-high p-8 animate-pulse h-[500px]" />
              ))}
            </div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-12"
            >
              {featured.map((product) => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard
                    product={product}
                    onAddToCart={onAddToCart}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* ===== Editorial Quote ===== */}
      <section className="py-32 relative overflow-hidden bg-surface-container-lowest">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="container mx-auto px-8 text-center relative z-10"
        >
          <span className="material-symbols-outlined text-primary text-5xl mb-12 opacity-50">
            format_quote
          </span>
          <blockquote className="text-3xl md:text-5xl font-headline text-on-surface leading-snug max-w-4xl mx-auto mb-12">
            Coffee is not just a morning ritual; it is a{' '}
            <span className="italic text-primary">dialogue</span> between the soil
            of the mountain and the precision of the flame.
          </blockquote>
          <cite className="text-sm uppercase tracking-[0.4em] text-on-surface-variant not-italic">
            — The Artisan Editorial Manifesto
          </cite>
        </motion.div>
      </section>

      {/* ===== The Roaster's Process / Testimonials ===== */}
      <section className="py-32 bg-surface-container">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20 max-w-2xl mx-auto">
            <h2 className="text-sm uppercase tracking-[0.3em] text-primary mb-4 font-semibold">
              The Jury Speaks
            </h2>
            <h3 className="text-4xl md:text-5xl font-headline text-on-surface mb-6">
              Echoes from the Laboratory
            </h3>
            <p className="text-on-surface-variant font-light">
              Critiques and praise from the world's most demanding palettes, from local sommeliers to international roasters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "The Midnight Editorial is a revelation. I've never tasted a dark roast with such precise clarity and zero ash.", author: "E. Caldwell", title: "Head Roaster, Berlin" },
              { text: "A truly transparent supply chain and an uncompromising approach to quality control. The Kenya Peaberry dances on the tongue.", author: "M. Rossi", title: "Sommelier, Milan" },
              { text: "Their dedication to the craft is palpable in every cup. It's not just coffee, it's a meticulously engineered experience.", author: "J. Davies", title: "Coffee Critic" }
            ].map((t, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-10 border border-outline-variant/10 rounded-xl bg-surface-container-low hover:border-primary/50 transition-colors duration-500 flex flex-col justify-between group"
              >
                <div>
                  <motion.span 
                    whileHover={{ rotate: 180 }}
                    className="material-symbols-outlined text-2xl text-primary mb-6 block w-fit"
                  >
                    grade
                  </motion.span>
                  <p className="text-lg text-on-surface italic leading-relaxed mb-8">"{t.text}"</p>
                </div>
                <div>
                  <div className="font-headline font-bold text-sm tracking-wide text-on-surface mb-1 uppercase">{t.author}</div>
                  <div className="text-xs tracking-widest text-primary font-semibold uppercase">{t.title}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Visit The Laboratory (Map Section) ===== */}
      <section className="relative h-[600px] bg-black border-t border-outline-variant/10 overflow-hidden">
        
        {/* Absolute positioned Map overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          className="absolute inset-0 z-0"
        >
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight="0" 
            marginWidth="0" 
            src="https://www.openstreetmap.org/export/embed.html?bbox=16.368%2C48.203%2C16.375%2C48.209&amp;layer=mapnik&amp;marker=48.206%2C16.3715"
            style={{ filter: 'grayscale(100%) invert(100%) contrast(83%)' }}
            title="Location Map"
          ></iframe>
        </motion.div>

        {/* Content Box */}
        <div className="relative z-10 container mx-auto px-8 h-full flex items-center justify-start pointer-events-none">
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-surface-container-lowest/80 backdrop-blur-xl border border-outline-variant/20 p-12 max-w-md rounded-lg pointer-events-auto shadow-2xl"
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-primary mb-4 font-semibold">
              The Roastery
            </h2>
            <h3 className="text-4xl font-headline text-on-surface mb-6">
              Visit The Laboratory
            </h3>
            <p className="text-on-surface-variant font-light mb-8">
              Hidden in the historic alleyways of Vienna, our roastery is open for tours, private cuppings, and direct acquisitions.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start text-sm">
                <span className="material-symbols-outlined text-primary mr-4 text-xl">location_on</span>
                <span className="text-on-surface-variant">Kärntner Straße 101<br/>1010 Vienna, Austria</span>
              </div>
              <div className="flex items-center text-sm">
                <span className="material-symbols-outlined text-primary mr-4 text-xl">schedule</span>
                <span className="text-on-surface-variant">Mon - Sat: 08:00 — 16:00</span>
              </div>
            </div>
            <a href="https://maps.google.com/?q=K%C3%A4rntner+Stra%C3%9Fe+101,+1010+Vienna,+Austria" target="_blank" rel="noopener noreferrer" className="block text-center w-full py-4 ghost-border border-primary text-primary hover:bg-primary hover:text-on-primary transition-all duration-300 font-semibold uppercase tracking-widest text-xs rounded">
              Get Directions
            </a>
          </motion.div>
        </div>
      </section>

    </>
  );
}
