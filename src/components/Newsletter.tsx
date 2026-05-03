import { motion } from 'motion/react';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent('Subscribe to Slab Archive Newsletter');
    const body = encodeURIComponent(
      `Hi,\n\n` +
      `I would like to subscribe to your Slab Archive newsletter.\n\n` +
      `Email: ${email}\n\n` +
      `Please add me to your mailing list for monthly updates on material arrivals and architectural project features.\n\n` +
      `Thank you!`
    );
    
    window.location.href = `mailto:concierge@archivalstone.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-[#FAF9F6] border-t border-editorial-border">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="font-serif text-[42px] text-editorial-text mb-6 italic tracking-tighter"
        >
          Subscribe to our Slab Archive
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="font-sans text-stone-400 mb-12 max-w-lg mx-auto text-lg font-light"
        >
          Monthly updates on material arrivals and architectural project features.
        </motion.p>
        
        <motion.form 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-0 max-w-xl mx-auto border border-editorial-border shadow-xl overflow-hidden"
        >
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="EMAIL ADDRESS" 
            className="flex-grow px-10 py-6 border-none focus:ring-0 font-sans text-[10px] font-bold tracking-[0.3em] bg-white placeholder:text-stone-300"
            required 
          />
          <button 
            type="submit"
            className="bg-editorial-text text-white px-12 py-6 font-sans font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-stone-800 transition-all"
          >
            Join Archive
          </button>
        </motion.form>
      </div>
    </section>
  );
}
