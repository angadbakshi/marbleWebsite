import { motion } from 'motion/react';

export default function TextureSection() {
  return (
    <section className="bg-[#121212] py-24 md:py-32 text-white overflow-hidden relative border-y border-white/5">
      <div className="absolute right-0 top-0 h-full w-full lg:w-1/2 opacity-30 lg:opacity-50">
        <img 
          alt="Stone Texture Detail" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuujVAwJlXvrKEISpst0ajOLSdTi2JbrVoWRGRTcGXlC2QB508vPHIDyhhPSboXBvj_Zq4k5iWVKAFpmVna1Og4FlkbwK-q3_x0T9uHdw8c9rjxb5_wFASPZbocHpcMKBBQcuiBwPsUt0LVz7U053i2wqxBDNpngeYa81q5MY8Ixpx5TOgfmm2xsy1luGyCQviPq1r7-NIiibpdoJKNhOJgrMPDgdDl7pktS5-FyyocZNBNc9M2MtaYhCKrYl2eNu5H4jpN7vBKgCs" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-transparent to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-16">
        <div className="lg:col-span-7 max-w-xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-10"
          >
            <div className="w-8 h-[1px] bg-white/30"></div>
            <span className="font-sans tracking-[0.4em] font-bold uppercase text-[9px] text-white/50">
              The Archival Standard
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-serif text-[48px] md:text-[80px] mb-10 leading-[0.9] italic tracking-tighter"
          >
            Defining <br/> Eras.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="font-sans text-white/60 mb-16 text-lg font-light leading-relaxed max-w-md"
          >
            We specialize in providing slabs that serve as the foundation for architectural masterpieces. 
            Color consistency, vein flow, and geological stability.
          </motion.p>
          
          <div className="grid grid-cols-2 sm:flex gap-12 md:gap-20">
            <Stat label="Exclusive Quarries" value="40+" />
            <Stat label="Slabs in Stock" value="12k" />
            <Stat label="Global Showrooms" value="15" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <span className="block font-serif text-[40px] text-white mb-2 italic tracking-tighter">{value}</span>
      <span className="font-sans text-white/30 font-bold uppercase text-[9px] tracking-[0.3em]">{label}</span>
    </motion.div>
  );
}
