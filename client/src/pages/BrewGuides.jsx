import { motion } from 'framer-motion';

export default function BrewGuides() {
  const guides = [
    {
      title: 'Hario V60',
      difficulty: 'Intermediate',
      time: '3:00 min',
      ratio: '1:16',
      icon: 'coffee_maker',
      description: 'A clean, crisp cup that highlights acidity and floral notes.'
    },
    {
      title: 'French Press',
      difficulty: 'Easy',
      time: '4:00 min',
      ratio: '1:15',
      icon: 'local_cafe',
      description: 'Full-bodied and robust, preserving all the natural coffee oils.'
    },
    {
      title: 'Chemex',
      difficulty: 'Hard',
      time: '5:00 min',
      ratio: '1:17',
      icon: 'water_drop',
      description: 'The laboratory standard for clarity and elegance in coffee.'
    },
    {
      title: 'AeroPress',
      difficulty: 'Easy',
      time: '2:00 min',
      ratio: '1:13',
      icon: 'blender',
      description: 'Engineered for versatility—from espresso-style to filter-clean.'
    }
  ];

  return (
    <div className="pt-28 pb-32">
      <div className="container mx-auto px-8">
        <header className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm uppercase tracking-[0.3em] text-primary mb-6 font-semibold"
          >
            The Laboratory Manual
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-headline text-on-surface mb-8"
          >
            Brew <span className="italic">Guides</span>
          </motion.h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-xl font-light leading-relaxed">
            Precision measurements for consistent results. Master the art of extraction with our vetted methodologies.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {guides.map((guide, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-surface-container-low border border-outline-variant/10 p-12 rounded flex flex-col md:flex-row gap-8 items-center"
            >
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-5xl">{guide.icon}</span>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-surface-container text-outline rounded">
                    {guide.difficulty}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-primary/10 text-primary rounded">
                    {guide.time}
                  </span>
                </div>
                <h3 className="text-3xl font-headline mb-4">{guide.title}</h3>
                <p className="text-on-surface-variant font-light mb-6">
                  {guide.description}
                </p>
                <div className="text-sm tracking-widest font-semibold text-on-surface">
                  IDEAL RATIO: <span className="text-primary">{guide.ratio}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
