import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Order Inquiry',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:3001/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: 'Order Inquiry', message: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-32">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row gap-24">
          {/* Left Column: Contact Info */}
          <div className="lg:w-1/3">
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm uppercase tracking-[0.3em] text-primary mb-6 font-semibold"
            >
              Correspondence
            </motion.h2>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-headline text-on-surface mb-12"
            >
              Get in <span className="italic">Touch</span>
            </motion.h1>
            
            <div className="space-y-12">
              <div>
                <h5 className="text-xs uppercase tracking-widest text-outline mb-4">Roastery & HQ</h5>
                <p className="text-lg font-light leading-relaxed">
                  124 Taborstraße<br />
                  Vienna, 1020<br />
                  Austria
                </p>
              </div>
              <div>
                <h5 className="text-xs uppercase tracking-widest text-outline mb-4">Electronic</h5>
                <p className="text-lg font-light leading-relaxed">
                  hello@artisaneditorial.com<br />
                  support@artisaneditorial.com
                </p>
              </div>
              <div>
                <h5 className="text-xs uppercase tracking-widest text-outline mb-4">Social Print</h5>
                <div className="flex gap-6 mt-2">
                  <a href="#" className="text-primary hover:text-on-surface transition-colors">Instagram</a>
                  <a href="#" className="text-primary hover:text-on-surface transition-colors">Threads</a>
                  <a href="#" className="text-primary hover:text-on-surface transition-colors">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:w-2/3 bg-surface-container-low p-12 rounded shadow-2xl border border-outline-variant/10 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-outline ml-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-surface-container p-4 border border-outline-variant/20 rounded focus:border-primary outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-outline ml-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full bg-surface-container p-4 border border-outline-variant/20 rounded focus:border-primary outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-outline ml-1">Subject</label>
                    <select 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-surface-container p-4 border border-outline-variant/20 rounded focus:border-primary outline-none transition-colors"
                    >
                      <option>Order Inquiry</option>
                      <option>Wholesale</option>
                      <option>Press</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-outline ml-1">Message</label>
                    <textarea 
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6" 
                      placeholder="How can we assist your ritual?"
                      className="w-full bg-surface-container p-4 border border-outline-variant/20 rounded focus:border-primary outline-none transition-colors resize-none"
                    ></textarea>
                  </div>
                  {error && (
                    <div className="text-red-500 text-sm mt-2 p-3 bg-red-500/10 border border-red-500/20 rounded">
                      {error}
                    </div>
                  )}
                  <button 
                    disabled={loading}
                    type="submit"
                    className="w-full py-5 gradient-btn text-on-primary font-bold uppercase tracking-widest text-xs rounded transition-all active:scale-[0.98] flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <motion.span 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="material-symbols-outlined"
                      >
                        sync
                      </motion.span>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center py-20 text-center"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12 }}
                    className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-8"
                  >
                    <span className="material-symbols-outlined text-4xl">check_circle</span>
                  </motion.div>
                  <h3 className="text-4xl font-headline mb-4">Correspondence Sent</h3>
                  <p className="text-on-surface-variant font-light mb-12 max-w-sm">
                    Your message has been logged in our editorial registry. We will curate a response within 24 business hours.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-xs uppercase tracking-widest font-bold text-primary hover:text-on-surface transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
