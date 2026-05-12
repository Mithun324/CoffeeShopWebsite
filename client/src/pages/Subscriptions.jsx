import { Link } from 'react-router-dom';

export default function Subscriptions() {
  const tiers = [
    {
      id: 'explorer',
      name: 'The Explorer',
      price: '$22',
      interval: 'Bi-Weekly',
      description: 'A curated journey through our rotating single-origin micro-lots, delivered fresh every two weeks.',
      perks: [
        'Free Shipping',
        'Early access to limited roasts',
        'Detailed tasting cards'
      ]
    },
    {
      id: 'ritual',
      name: 'The Daily Ritual',
      price: '$38',
      interval: 'Weekly',
      featured: true,
      description: 'Our signature heavy-bodied house blend, guaranteed to fuel your everyday morning espresso or pour-over.',
      perks: [
        'Free Shipping',
        '15% off all additional orders',
        'Complimentary brewing gear annually'
      ]
    },
    {
      id: 'aficionado',
      name: 'The Aficionado',
      price: '$55',
      interval: 'Monthly',
      description: 'The definitive experience. An exclusive box of ultra-rare reserve lots and experimental processing methods.',
      perks: [
        'Free Shipping',
        'Private cupping invites in Vienna',
        'Direct farm-to-cup traceability reports'
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-32 bg-surface-container-lowest">
      <div className="container mx-auto px-8 max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-24 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-on-surface mb-6">
            Join the <span className="italic text-primary">Laboratory</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
            Elevate your morning ritual to an exact science. Subscribe to receive freshly roasted artisan coffee right to your doorstep, uninterrupted.
          </p>
        </div>

        {/* Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, index) => (
            <div 
              key={tier.id} 
              className={`relative flex flex-col p-10 rounded shadow-2xl transition-all duration-500 animate-fade-in-up hover:-translate-y-2
                ${index === 1 ? 'animation-delay-200' : index === 2 ? 'animation-delay-400' : ''}
                ${tier.featured ? 'bg-surface-container border-2 border-primary/50 text-on-surface scale-105 z-10' : 'bg-surface-container-low border border-outline-variant/10 text-on-surface'}
              `}
            >
              {tier.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-on-primary px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full">
                  Most Popular
                </div>
              )}

              <h2 className="text-2xl font-headline font-bold mb-2">{tier.name}</h2>
              <div className="mb-6 pb-6 border-b border-outline-variant/20 flex items-end">
                <span className="text-5xl font-headline text-primary mr-2">{tier.price}</span>
                <span className="text-sm text-on-surface-variant font-light mb-1 uppercase tracking-widest">/ {tier.interval}</span>
              </div>
              
              <p className="text-sm text-on-surface-variant mb-8 leading-relaxed italic min-h-[60px]">
                {tier.description}
              </p>

              <ul className="flex-1 space-y-4 mb-10">
                {tier.perks.map((perk, i) => (
                  <li key={i} className="flex items-start">
                    <span className="material-symbols-outlined text-primary text-sm mr-3 mt-1">check_circle</span>
                    <span className="text-sm font-light text-on-surface">{perk}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/checkout"
                className={`w-full py-4 uppercase tracking-widest text-xs font-semibold rounded text-center transition-all duration-300
                  ${tier.featured ? 'gradient-btn text-on-primary shadow-lg shadow-primary/20 hover:scale-[1.02]' : 'ghost-border text-on-surface hover:bg-surface-container-high border-outline-variant/40'}
                `}
              >
                Join {tier.name}
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
