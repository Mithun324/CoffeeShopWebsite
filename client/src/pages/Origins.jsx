import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Origins() {
  const regions = [
    {
      name: 'Ethiopia',
      title: 'The Birthplace of Arabica',
      description: 'High in the mountains of Yirgacheffe, coffee grows wild in ancient forests. The washed process here produces beans renowned over the world for their intense floral aromatics, bright citrus acidity, and delicate, tea-like body.',
      image: 'https://images.unsplash.com/photo-1511556820780-d912e42b4980?auto=format&fit=crop&q=80',
      elevation: '1,700 - 2,200 MASL',
      process: 'Washed & Natural',
      slug: 'light'
    },
    {
      name: 'Colombia',
      title: 'The Volcanic High Andes',
      description: 'The lush, rolling hills of Huila boast nutrient-rich volcanic soil and shade-grown canopies. Colombian beans are celebrated for their rich chocolate bases, surprising hints of wild berries, and a luxurious caramel sweetness.',
      image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80',
      elevation: '1,500 - 1,900 MASL',
      process: 'Washed, Honey, Natural',
      slug: 'medium'
    },
    {
      name: 'Sumatra',
      title: 'The Equatorial Rainforest',
      description: 'From the misty highlands of North Sumatra, farmers utilize the traditional wet-hulled (Giling Basah) method. The result is an incredibly low-acid, heavy-bodied cup bursting with deep earthy notes, damp cedar, and dark cocoa.',
      image: 'https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&q=80',
      elevation: '1,000 - 1,600 MASL',
      process: 'Wet-Hulled (Giling Basah)',
      slug: 'dark'
    }
  ];

  return (
    <div className="bg-background text-on-surface">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30 z-10" />
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2 }}
            src="https://images.unsplash.com/photo-1611162618479-ee3d24aaaa17?auto=format&fit=crop&q=80" 
            alt="Coffee Farm" 
            className="w-full h-full object-cover filter grayscale-[60%] brightness-[40%]"
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="container mx-auto px-8 relative z-20 text-center"
        >
          <h2 className="text-sm uppercase tracking-[0.4em] text-primary mb-6 font-semibold">
            Between the Tropics of Cancer and Capricorn
          </h2>
          <h1 className="text-6xl md:text-8xl font-headline font-bold mb-8">
            The Bean Belt
          </h1>
          <p className="max-w-3xl mx-auto text-xl font-light text-on-surface-variant leading-relaxed mb-12">
            Every cup of coffee is a geographical footprint. Altitude, micro-climates, soil composition, and generations of farming tradition converge to produce the nuanced profiles in our roastery.
          </p>
          <motion.div 
            animate={{ height: [0, 96, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px bg-primary mx-auto" 
          />
        </motion.div>
      </section>

      {/* Terroir Educational Strip */}
      <section className="py-24 bg-surface-container border-y border-outline-variant/10 relative z-20">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { icon: "landscape", title: "Altitude (MASL)", text: "Higher elevations mean cooler nights, slowing bean maturation allowing complex sugars to develop thoroughly before harvest." },
              { icon: "water_drop", title: "Processing", text: "Whether washed for clarity, natural for fruit-forward funk, or honey processed for sweetness, the method drastically alters the cup." },
              { icon: "forest", title: "Soil & Shade", text: "Volcanic loam and thick shade canopies provide the rich organic matter required for sustaining dense, flavorful cherries." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="space-y-4"
              >
                <span className="material-symbols-outlined text-4xl text-primary mb-2">{item.icon}</span>
                <h3 className="text-xl font-headline">{item.title}</h3>
                <p className="text-sm font-light text-on-surface-variant leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Showcases */}
      <section className="py-12 bg-background relative z-20">
        {regions.map((region, idx) => (
          <div key={region.name} className={`min-h-[70vh] flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-stretch group`}>
            {/* Image Side */}
            <div className="w-full md:w-1/2 relative overflow-hidden">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-1000 z-10" />
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 2 }}
                src={region.image} 
                alt={`${region.name} farm`} 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            
            {/* Text Side */}
            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 1 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full md:w-1/2 flex items-center p-12 lg:p-24 bg-surface-container-low group-hover:bg-surface-container transition-colors duration-700"
            >
              <div className="max-w-xl">
                <div className="text-xs uppercase tracking-[0.3em] font-semibold text-primary mb-4 flex items-center">
                  <span className="w-8 h-px bg-primary mr-4" />
                  Origin Standard
                </div>
                <h2 className="text-5xl font-headline mb-4">{region.name}</h2>
                <h3 className="text-2xl font-headline italic text-on-surface-variant mb-6">{region.title}</h3>
                <p className="text-lg font-light leading-relaxed text-on-surface-variant mb-10">
                  {region.description}
                </p>
                
                <div className="grid grid-cols-2 gap-6 mb-12 pb-8 border-b border-outline-variant/20">
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-outline mb-1">Elevation</h4>
                    <p className="font-semibold text-on-surface">{region.elevation}</p>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-outline mb-1">Processing</h4>
                    <p className="font-semibold text-on-surface">{region.process}</p>
                  </div>
                </div>

                <Link
                  to={`/shop?roast=${region.slug}`}
                  className="inline-flex items-center px-8 py-4 ghost-border hover:bg-surface-container-high transition-colors uppercase tracking-widest text-xs font-semibold rounded"
                >
                  Explore {region.name} Roasts
                  <span className="material-symbols-outlined ml-3 text-lg transition-transform group-hover:translate-x-2">arrow_right_alt</span>
                </Link>
              </div>
            </motion.div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-32 bg-surface-container-lowest text-center relative z-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="container mx-auto px-8"
        >
          <motion.span 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="material-symbols-outlined text-6xl text-primary mb-8 block w-fit mx-auto"
          >
            public
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-headline mb-6">Taste the Globe</h2>
          <p className="max-w-2xl mx-auto text-on-surface-variant leading-relaxed mb-10">
            From the birthplace of coffee to the misty equatorial rainforests, our curated collection is ready for your ritual.
          </p>
          <Link
            to="/shop"
            className="inline-block px-12 py-5 gradient-btn text-on-primary font-semibold uppercase tracking-widest text-sm rounded transition-all duration-300 shadow-lg shadow-primary/20"
          >
            Sourced Collection
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
