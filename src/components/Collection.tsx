import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteSettings } from '../context/SiteSettings';

interface Stone {
  id: string;
  name: string;
  origin: string;
  category: string;
  featured: boolean;
  images: string[];
}

export default function Collection() {
  const [activeCategory, setActiveCategory] = useState("All Stones");
  const [stones, setStones] = useState<Stone[]>([]);
  const navigate = useNavigate();
  const s = useSiteSettings();

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(setStones)
      .catch(() => {});
  }, []);

  // Ordered by admin-defined categories; unknown categories appended at end
  const usedCats = new Set(stones.map(st => st.category));
  const categories = ["All Stones", ...s.categories.filter(c => usedCats.has(c)), ...Array.from(usedCats).filter(c => !s.categories.includes(c))];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-editorial-border" id="collection">
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-20 gap-8">
        <div className="max-w-2xl">
          <span className="font-sans text-stone-400 font-bold mb-4 block uppercase text-[9px] tracking-[0.4em]">Inventory Catalog</span>
          <h2 className="font-serif text-4xl md:text-5xl text-editorial-text mb-6">Our Collection</h2>
          <p className="font-sans text-editorial-text/70 leading-relaxed text-lg font-light">
            Each slab in our archive is hand-selected from exclusive quarries in Tuscany and Carrara, 
            ensuring unparalleled vein continuity and structural integrity.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2 md:gap-8 overflow-x-auto whitespace-nowrap no-scrollbar border-b border-editorial-border pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-sans text-[10px] font-bold tracking-[0.3em] uppercase pb-2 transition-all border-b ${
                activeCategory === cat ? 'text-black border-black' : 'text-stone-300 border-transparent hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
        {stones.filter(s => activeCategory === "All Stones" || s.category === activeCategory).map((stone) => (
          <motion.div
            layout
            key={stone.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            onClick={() => navigate(`/products/${stone.id}`)}
            className={`group cursor-pointer ${stone.featured ? 'sm:col-span-2 lg:col-span-8' : 'lg:col-span-4'}`}
          >
            <div className="relative overflow-hidden mb-6 bg-stone-100 aspect-[4/3] lg:aspect-auto border border-editorial-border">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
                alt={stone.name} 
                className={`w-full object-cover transition-opacity group-hover:opacity-90 ${stone.featured ? 'lg:aspect-[16/9]' : 'aspect-square'}`}
                src={stone.images?.[0] ?? ''}
              />
            </div>
            
            <div className="flex justify-between items-start border-b border-editorial-border pb-4">
              <div>
                <span className="font-sans text-stone-400 text-[9px] font-bold tracking-[0.3em] uppercase">{stone.origin}</span>
                <h3 className="font-serif text-2xl mt-1 italic tracking-tight">{stone.name}</h3>
              </div>
              <div className="p-2 text-stone-300 group-hover:text-black transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1 duration-500">
                <ArrowUpRight size={20} strokeWidth={1} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
