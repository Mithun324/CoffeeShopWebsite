import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Story() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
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
    <div className="bg-background text-on-surface">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/20 z-10" />
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80"
            alt="Coffee Roasting"
            className="w-full h-full object-cover filter brightness-[40%]"
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="container mx-auto px-8 relative z-20"
        >
          <div className="max-w-3xl">
            <h2 className="text-sm uppercase tracking-[0.4em] text-primary mb-6 font-semibold">
              The Genesis
            </h2>
            <h1 className="text-5xl md:text-8xl font-headline font-bold mb-8 leading-tight">
              An Editorial<br />
              <span className="italic text-primary font-normal">Approach</span> to Coffee
            </h1>
            <p className="text-xl font-light text-on-surface-variant leading-relaxed mb-12">
              We started with a simple question: What if we treated coffee roasting with the exactitude and narrative depth of fine journalism? Thus, The Artisan Editorial was born in the historic roasteries of Vienna.
            </p>
          </div>
        </motion.div>
      </section>

      {/* The Philosophy Grid */}
      <section className="py-32 bg-surface-container relative z-20">
        <div className="container mx-auto px-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center mb-24 max-w-2xl mx-auto"
          >
            <span className="material-symbols-outlined text-6xl text-primary mb-6">menu_book</span>
            <h2 className="text-4xl md:text-5xl font-headline mb-6">Our Philosophy</h2>
            <p className="text-on-surface-variant leading-relaxed">
              We see the bean as our raw text. The roasting process is the editing phase. The final cup is the published story. Every step is traceable, purposeful, and transparent.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
          >
            {[
              { title: "Direct Trade", icon: "handshake", text: "We bypass standard commodities markets. We work directly with generational farmers across the Bean Belt, ensuring ethical wages and pristine agricultural practices." },
              { title: "Precision Roasting", icon: "local_fire_department", text: "Using heavily modified, analog drum roasters augmented with digital temperature profiling arrays, we bring out the terroir without burning away the bean's soul." },
              { title: "Traceability", icon: "fingerprint", text: "Every bag contains a unique lot number. We invite our readers to track exactly which hemisphere, altitude, and soil composition their morning cup came from." }
            ].map((pillar, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-surface-container-low p-10 border border-outline-variant/10 hover:border-primary/50 transition-colors duration-500 rounded flex flex-col items-start group"
              >
                <motion.span 
                  whileHover={{ rotate: 15 }}
                  className="material-symbols-outlined text-4xl text-primary mb-6"
                >
                  {pillar.icon}
                </motion.span>
                <h3 className="text-2xl font-headline mb-4">{pillar.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed font-light">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Roastery Section */}
      <section className="py-24 bg-background relative z-20 border-y border-outline-variant/10">
        <div className="container mx-auto px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full md:w-1/2"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded group shadow-2xl">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 transition-opacity duration-1000 group-hover:opacity-0" />
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 2 }}
                  src="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80"
                  alt="Inside the Roastery"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full md:w-1/2 max-w-xl"
            >
              <h2 className="text-sm uppercase tracking-[0.3em] text-primary mb-4 font-semibold">
                The Laboratory
              </h2>
              <h3 className="text-4xl md:text-5xl font-headline mb-8">
                Where Science Meets <span className="italic">Art</span>
              </h3>
              <p className="text-lg text-on-surface-variant font-light leading-relaxed mb-6">
                Tucked away in the dense, creative alleyways of Vienna, our roastery functions less like a factory and more like a laboratory. It is entirely open to the public during production hours. We believe that hiding the craft diminishes its value.
              </p>
              <p className="text-lg text-on-surface-variant font-light leading-relaxed mb-12">
                We cup, score, and evaluate over 300 different lots annually, selecting no more than a dozen to feature in our final collection. Only the most expressive profiles make the final edit.
              </p>

              <Link
                to="/shop"
                className="inline-flex items-center px-8 py-4 ghost-border hover:bg-surface-container-high transition-colors uppercase tracking-widest text-xs font-semibold rounded text-on-surface group"
              >
                Browse Our Curations
                <span className="material-symbols-outlined ml-3 text-lg transition-transform group-hover:translate-x-2">arrow_right_alt</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
