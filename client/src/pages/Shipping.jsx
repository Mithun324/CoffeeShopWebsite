import { motion } from 'framer-motion';

export default function Shipping() {
  const policies = [
    {
      title: 'Roast to Ship',
      icon: 'local_fire_department',
      details: 'All orders are roasted within 24 hours of purchase. We ship Monday through Friday to ensure you receive the freshest beans possible.'
    },
    {
      title: 'Global Logistics',
      icon: 'public',
      details: 'We ship to over 50 countries. International shipping times vary between 5-12 business days depending on customs and local carriers.'
    },
    {
      title: 'Packaging Standard',
      icon: 'package_2',
      details: 'Our bags are CO2 neutral and fully recyclable. We use nitrogen flushing for long-term freshness without compromising the beans.'
    },
    {
      title: 'Returns & Quality',
      icon: 'verified',
      details: 'Since coffee is a perishable food item, we cannot accept returns. However, if your order is damaged or incorrect, we will make it right.'
    }
  ];

  return (
    <div className="pt-28 pb-32">
      <div className="container mx-auto px-8 max-w-5xl">
        <header className="mb-24 text-center">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm uppercase tracking-[0.3em] text-primary mb-6 font-semibold"
          >
            Logistics & Handling
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-headline text-on-surface mb-8"
          >
            Delivery <span className="italic">Standards</span>
          </motion.h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-12" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {policies.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-4xl text-primary">{p.icon}</span>
                <h3 className="text-2xl font-headline">{p.title}</h3>
              </div>
              <p className="text-on-surface-variant font-light leading-relaxed text-lg border-l-2 border-primary/20 pl-6">
                {p.details}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 bg-surface-container-high rounded border border-outline-variant/10 text-center"
        >
          <h4 className="text-xl font-headline mb-4">Track your Ritual</h4>
          <p className="text-on-surface-variant font-light mb-8">
            Already have an order number? Enter it below to see your beans' journey.
          </p>
          <div className="flex max-w-md mx-auto gap-4">
            <input 
              type="text" 
              placeholder="AR-987456"
              className="flex-1 bg-surface-container p-4 border border-outline-variant/20 rounded focus:border-primary outline-none"
            />
            <button className="px-8 py-4 bg-primary text-on-primary font-bold uppercase tracking-widest text-xs rounded">
              Track
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
