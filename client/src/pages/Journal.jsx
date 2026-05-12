import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Journal() {
  const posts = [
    {
      date: 'April 12, 2024',
      title: 'The Art of the Bloom',
      excerpt: 'Why pre-wetting your coffee grounds is the most critical step in manual brewing.',
      category: 'Brewing',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80'
    },
    {
      date: 'March 28, 2024',
      title: 'Sourcing in Huehuetenango',
      excerpt: 'A narrative journey into the high-altitude farms of Guatemala.',
      category: 'Origins',
      image: 'https://images.unsplash.com/photo-1559056191-4917a212ecbc?auto=format&fit=crop&q=80'
    },
    {
      date: 'March 15, 2024',
      title: 'Roast Profiles Decoded',
      excerpt: 'Understanding the Maillard reaction and how it shapes your morning cup.',
      category: 'Science',
      image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="pt-28 pb-32">
      <div className="container mx-auto px-8">
        <header className="mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm uppercase tracking-[0.3em] text-primary mb-6 font-semibold"
          >
            The Editorial Journal
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-8xl font-headline text-on-surface mb-8"
          >
            Daily <span className="italic">Prints</span>
          </motion.h1>
          <p className="text-on-surface-variant max-w-2xl text-xl font-light leading-relaxed">
            Exploring the intersection of coffee culture, science, and the human narrative.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {posts.map((post, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden mb-8 rounded shadow-2xl">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.2 }}
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 bg-background/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-on-surface">
                  {post.category}
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-[10px] uppercase tracking-[0.2em] text-outline">{post.date}</div>
                <h3 className="text-3xl font-headline group-hover:text-primary transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-on-surface-variant font-light leading-relaxed">
                  {post.excerpt}
                </p>
                <Link 
                  to="/story"
                  className="pt-4 flex items-center text-xs uppercase tracking-widest font-semibold text-primary group-hover:text-on-surface transition-colors"
                >
                  Read Article
                  <span className="material-symbols-outlined ml-2 text-lg group-hover:translate-x-2 transition-transform">arrow_right_alt</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
