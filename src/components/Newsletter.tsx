import { motion } from 'motion/react';
import { useState } from 'react';
import { useSiteSettings } from '../context/SiteSettings';

export default function Newsletter() {
  const s = useSiteSettings();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'duplicate' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.status === 409) { setStatus('duplicate'); return; }
      if (!res.ok) throw new Error();
      setStatus('sent');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section data-cms-section className="py-24 px-6 md:px-12 bg-[#FAF9F6] border-t border-editorial-border">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="font-serif text-[42px] text-editorial-text mb-6 italic tracking-tighter"
        >
          {s.newsletter.headline}
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="font-sans text-stone-400 mb-12 max-w-lg mx-auto text-lg font-light"
        >
          {s.newsletter.body}
        </motion.p>
        
        {status === 'sent' ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl mx-auto border border-stone-200 bg-white px-10 py-10 flex flex-col items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M4 10l5 5 7-8" stroke="#1c1917" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <p className="font-serif italic text-stone-900 text-xl">Thank you for subscribing.</p>
            <p className="font-sans text-stone-400 text-sm font-light">Expect our next dispatch in your inbox soon.</p>
          </motion.div>
        ) : (
          <>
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
                disabled={status === 'sending'}
                className="bg-editorial-text text-white px-12 py-6 font-sans font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-stone-800 transition-all disabled:opacity-60"
              >
                {status === 'sending' ? 'Joining…' : 'Join Archive'}
              </button>
            </motion.form>
            {status === 'duplicate' && (
              <p className="mt-4 font-sans text-xs text-stone-400">This email is already subscribed.</p>
            )}
            {status === 'error' && (
              <p className="mt-4 font-sans text-xs text-red-500">Something went wrong. Please try again.</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
