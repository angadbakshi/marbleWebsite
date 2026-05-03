import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSiteSettings } from '../context/SiteSettings';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const s = useSiteSettings();

  function goToCollection() {
    if (location.pathname === '/') {
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#collection');
    }
  }

  function goToContact() {
    if (location.pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact');
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-editorial-border py-6 lg:py-8 h-auto flex items-center" style={{ backgroundColor: 'var(--color-editorial-nav-bg, #FAF9F6)' }}>
      <nav className="max-w-7xl mx-auto w-full px-6 md:px-12 flex justify-between items-baseline">
        <div className="flex flex-col cursor-pointer" onClick={() => navigate('/')}>
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] mb-1 opacity-40">{s.brand.tagline}</span>
          {s.brand.logoUrl ? (
            <img src={s.brand.logoUrl} alt={s.brand.name} className="h-8 w-auto object-contain" />
          ) : (
            <div className="text-2xl md:text-3xl font-serif italic tracking-tighter text-editorial-text lowercase">
              {s.brand.name}
            </div>
          )}
        </div>

        <div className="hidden md:flex gap-x-10 items-center font-bold text-[11px] uppercase tracking-[0.2em]">
          <button onClick={goToCollection} className="text-stone-400 hover:text-black transition-colors">Collection</button>
          <button onClick={() => navigate('/blog')} className={`transition-colors ${location.pathname.startsWith('/blog') ? 'text-black border-b border-black pb-0.5' : 'text-stone-400 hover:text-black'}`}>Journal</button>
          <button onClick={goToContact} className="text-stone-400 hover:text-black transition-colors">Showrooms</button>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <button 
            className="hidden sm:block border border-editorial-text text-editorial-text px-8 py-3 text-[10px] font-bold tracking-[0.2em] hover:bg-black hover:text-white transition-all uppercase whitespace-nowrap"
            onClick={goToContact}
          >
            {s.navbar.ctaLabel}
          </button>
          <button 
            className="md:hidden flex items-center text-black"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full border-b border-editorial-border px-6 py-12 flex flex-col items-center space-y-8 md:hidden font-bold text-[11px] uppercase tracking-[0.3em]" style={{ backgroundColor: 'var(--color-editorial-nav-bg, #FAF9F6)' }}
          >
            <button onClick={() => { goToCollection(); setIsMobileMenuOpen(false); }} className="text-stone-400">Collection</button>
            <button onClick={() => { navigate('/blog'); setIsMobileMenuOpen(false); }} className="text-stone-400">Journal</button>
            <button onClick={() => { goToContact(); setIsMobileMenuOpen(false); }} className="text-stone-400">Showrooms</button>
            <button 
              className="bg-black text-white px-10 py-4 w-full"
              onClick={() => {
                setIsMobileMenuOpen(false);
                goToContact();
              }}
            >
              {s.navbar.ctaLabel}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
