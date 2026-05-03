import { motion } from 'motion/react';
import { useSiteSettings } from '../context/SiteSettings';

export default function Hero() {
  const s = useSiteSettings();
  const headlineLines = s.hero.headline.split('\n');
  const subtextLines = s.hero.subtext.split('\n');

  return (
    <section className="relative min-h-[90vh] flex items-center px-6 md:px-12 max-w-7xl mx-auto py-10 lg:py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center w-full">
        <div className="md:col-span-7 flex flex-col">

          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-serif leading-[0.85] italic tracking-tighter mb-12"
            style={{ fontSize: 'var(--cms-hero-font-size, clamp(64px,10vw,120px))' }}
          >
            {headlineLines.map((line, i) => (
              <span key={i}>{line}{i < headlineLines.length - 1 && <br />}</span>
            ))}
          </motion.h1>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <p className="text-sm leading-relaxed text-editorial-text/80 font-medium">
                {subtextLines.map((line, i) => (
                  <span key={i}>{line}{i < subtextLines.length - 1 && <br />}</span>
                ))}
              </p>
              <button 
                data-cms-btn
                className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2 hover:translate-x-2 transition-transform w-fit"
                onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {s.hero.ctaLabel}
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col justify-end hidden sm:flex"
            >
              <div className="text-[9px] uppercase tracking-widest font-bold mb-1 opacity-40">{s.hero.originLabel}</div>
              <p className="text-xs italic font-serif">{s.hero.originName}</p>
              <p className="text-xs italic font-serif tracking-tight">{s.hero.originCoords}</p>
            </motion.div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="md:col-span-5 h-[500px] md:h-[600px] relative shadow-2xl group overflow-hidden border border-editorial-border"
        >
          <img 
            alt="Hero Archival"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            src={s.hero.imageUrl}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          <div className="absolute bottom-8 left-8 text-white text-6xl font-serif italic opacity-70">01.</div>
        </motion.div>
      </div>
    </section>
  );
}
