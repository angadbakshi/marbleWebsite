import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center px-6 md:px-12 max-w-7xl mx-auto py-10 lg:py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center w-full">
        <div className="md:col-span-7 flex flex-col">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-8 flex items-center gap-4"
          >
            <div className="w-10 h-[1.5px] bg-black opacity-30"></div>
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-black/50">
              Vol. IV — Iss. 24
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-serif text-[64px] md:text-[100px] lg:text-[120px] leading-[0.85] italic tracking-tighter mb-12"
          >
            Curated <br/> Material.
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
                An archival exploration into the rarest natural stone formations. 
                Each slab is a geological manifesto of time, pressure, and silent architecture.
              </p>
              <button 
                className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2 hover:translate-x-2 transition-transform w-fit"
                onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore the Archive &rarr;
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col justify-end hidden sm:flex"
            >
              <div className="text-[9px] uppercase tracking-widest font-bold mb-1 opacity-40">Primary Origins</div>
              <p className="text-xs italic font-serif">Carrara, Tuscany — Italy</p>
              <p className="text-xs italic font-serif tracking-tight">44.0793° N, 10.1026° E</p>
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
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzZuOtq3PFSEuc8zXuZ6D5xAP1MMCDPZaJcK99wNWJrk0B5U3-nWotQ22PzJugy8fAKyFQqrzAty4eXgOFSq8GFcIR7mgx6o7df6EjgP4CHKk6r4eT2qWvN1pLm4e1erLv4oryr1Bnvv_rEQ95KXkJJfYMIFz1RBY3LQ6w-LR0hwULMEfTeSgVFP7M6zZa0Jx_6yo97mUbphXGXmCFfobySmNQsFvtaZXGK6df48m0Ax-tzavnmDLbF78fLQoOuR1KqXdlhoUhOJ3P"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          <div className="absolute bottom-8 left-8 text-white text-6xl font-serif italic opacity-70">01.</div>
        </motion.div>
      </div>
    </section>
  );
}
