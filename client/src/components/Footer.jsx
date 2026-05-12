import { Link } from 'react-router-dom';

export default function Footer() {
  const columns = [
    {
      title: 'Shop',
      links: [
        { label: 'Our Beans', to: '/shop' },
        { label: 'Subscriptions', to: '/subscriptions' },
        { label: 'Equipment', to: '/shop?category=equipment' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'Our Story', to: '/story' },
        { label: 'Journal', to: '/journal' },
        { label: 'Roastery', to: '/story' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Brew Guides', to: '/brew-guides' },
        { label: 'Shipping', to: '/shipping' },
        { label: 'Contact', to: '/contact' },
      ],
    },
  ];

  return (
    <footer className="bg-surface-container-lowest">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 px-8 md:px-12 py-24 max-w-7xl mx-auto">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="text-3xl font-headline text-primary-fixed-dim italic mb-8 block">
            The Artisan
          </Link>
          <p className="text-outline font-body text-xs tracking-widest uppercase leading-relaxed max-w-[200px]">
            Curating the world's finest roasts for the discerning reader.
          </p>
        </div>

        {/* Link Columns */}
        {columns.map((col) => (
          <div key={col.title} className="space-y-4">
            <h5 className="text-primary font-body text-sm font-light tracking-widest uppercase mb-6">
              {col.title}
            </h5>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-outline hover:text-on-surface transition-colors duration-400 font-body text-xs tracking-widest uppercase"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 pb-12">
        <div className="pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.2em] text-outline uppercase">
          <div>© 2024 The Artisan Editorial. Roasted with precision.</div>
          <div className="mt-4 md:mt-0 flex space-x-8">
            <Link to="/legal" className="hover:text-on-surface transition-colors">Privacy</Link>
            <Link to="/legal" className="hover:text-on-surface transition-colors">Terms</Link>
            <Link to="/legal" className="hover:text-on-surface transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
