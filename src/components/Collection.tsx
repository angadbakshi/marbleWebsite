import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const STONES = [
  {
    id: 1,
    name: "Calacatta Gold",
    origin: "Marble / Italy",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmW6jhXH2bNcmP8NBMEBUnexwjvTHh3TSZfUzwmt_OeEngeP8tlG-VGADUZbqg8-GLhqnlPORctGKWrTQIYmpL-cu4xakGEvu1Djicsavf0K22gfxiC1JlnY4ni9td6cNiqJt1wTJpIp4iI1D5Z4Q4APdMNnacz1Pd6tkiFNV4XAvVlix7UJPsoamKfNY_3XylusXbLpIvCzSimuIk2Z6nnL-zE8nGiz7_XvXLYsALi5FtGtvN_YiN1kuYDhW-f6VDhUdkvE6zhapb",
    featured: true,
    category: "Marble"
  },
  {
    id: 2,
    name: "Arabescato Vagli",
    origin: "Marble / Tuscany",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPOjPa_MXlt-yD3EuAgkFucD23OnEwDtQqA3cqTSD26YDTcClStAbaLC25848h6A2o6mQQErQQyk_lkWlVRFaQD_IiuwBIeKvefpKgjpnPtUBsL9NduZzdbwbqIducob8_u3AAAtwJsaIDsSjDUILxhKc02NtB7tO5Eni3FNQQFfH5WPDtAI5SN9ymlnjwT0VzvS02E9SC_LZi0YKUcrJ0LgudKlPUg5kpRfwiONAxYc8lIBFcP_-CB0g68wg9njHKu46ZakcCc7ge",
    category: "Marble"
  },
  {
    id: 3,
    name: "Nero Marquina",
    origin: "Marble / Spain",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2Hd-6XB_iT_HEsNe-zpsm568tGpRE5Y6k1mdoHQRC0oZoI_0TGIn1VZM1CeBl54i8nOnkVNFeQMncZKtQEoemJykZIWyZTZHn620opewgek1qz5fOOtI8OCV2-X8eiDPPQGuZ7lsSH_TmxGeuoNR3-nH4jNZgeAufhzoIh7_dFgmNkZgB1HOTT2BJMrZlxdaBHD0ls5M3B2i3uUWSIQ9NEpMRqpH1ZYQt0zciZDV31OLTNnldup9phehkS__hQ1Z2U8PLBV_xc7EZ",
    category: "Marble"
  },
  {
    id: 4,
    name: "Pietra Grey",
    origin: "Marble / Iran",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXMjvBwCJPR5MYhCM9urLN3x0VGWThZLRJPzxoYUh6Y6mBioTvk9GOAEOB9s4g3q6OdZslhVebibYLgHDXFxeUj56TErTcGiDXa-CUXs3jWU6p236oBPS5H_Qfv5Fh2DwtkfOGYqZFKB5SytX6D7gTCfheuPPdxUYonls0sy99V7MPZqEkMC1XdhFl-JPOe83ojkzYHHxW6nyV6Pu7-qNoYVNwI9shkSfZYo0nIrcCmidTnD4sobFWhuh22wqNcilbQ3_513d2B6zj",
    category: "Marble"
  },
  {
    id: 5,
    name: "Verde Alpi",
    origin: "Marble / Italy",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFMRIo6cCVhrRVtVLnmmAb9qp9f26yI8x9V-9mIjcs7V8n6AuHCE_yDXLbzhk0I-skQZCWo4_4bfwMwxppJTgqFFIBL_s4TjmyZIWSuLyW6U3HiVBI3r4QDO2rg1DAX9T1WwzINy3hBMnvfdp68EeulDj9VitHhqp-5_VeFFTbm25WFQxx7BA_TD7a223tmL2xnul52zSsGxDDY_j1Q9xpGzqkgkho-Y_2xvMaPzDGSmOEJKQgMXENbef7rXS8kgglbMf0CcQDJd3m",
    category: "Marble"
  },
  {
    id: 6,
    name: "Black Pearl",
    origin: "Granite / Norway",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuujVAwJlXvrKEISpst0ajOLSdTi2JbrVoWRGRTcGXlC2QB508vPHIDyhhPSboXBvj_Zq4k5iWVKAFpmVna1Og4FlkbwK-q3_x0T9uHdw8c9rjxb5_wFASPZbocHpcMKBBQcuiBwPsUt0LVz7U053i2wqxBDNpngeYa81q5MY8Ixpx5TOgfmm2xsy1luGyCQviPq1r7-NIiibpdoJKNhOJgrMPDgdDl7pktS5-FyyocZNBNc9M2MtaYhCKrYl2eNu5H4jpN7vBKgCs",
    featured: false,
    category: "Granite"
  },
  {
    id: 7,
    name: "Sparkling White",
    origin: "Granite / India",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmW6jhXH2bNcmP8NBMEBUnexwjvTHh3TSZfUzwmt_OeEngeP8tlG-VGADUZbqg8-GLhqnlPORctGKWrTQIYmpL-cu4xakGEvu1Djicsavf0K22gfxiC1JlnY4ni9td6cNiqJt1wTJpIp4iI1D5Z4Q4APdMNnacz1Pd6tkiFNV4XAvVlix7UJPsoamKfNY_3XylusXbLpIvCzSimuIk2Z6nnL-zE8nGiz7_XvXLYsALi5FtGtvN_YiN1kuYDhW-f6VDhUdkvE6zhapb",
    featured: false,
    category: "Granite"
  },
  {
    id: 8,
    name: "Premium White",
    origin: "Quartzite / Brazil",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPOjPa_MXlt-yD3EuAgkFucD23OnEwDtQqA3cqTSD26YDTcClStAbaLC25848h6A2o6mQQErQQyk_lkWlVRFaQD_IiuwBIeKvefpKgjpnPtUBsL9NduZzdbwbqIducob8_u3AAAtwJsaIDsSjDUILxhKc02NtB7tO5Eni3FNQQFfH5WPDtAI5SN9ymlnjwT0VzvS02E9SC_LZi0YKUcrJ0LgudKlPUg5kpRfwiONAxYc8lIBFcP_-CB0g68wg9njHKu46ZakcCc7ge",
    featured: false,
    category: "Quartzite"
  },
  {
    id: 9,
    name: "Stellar White",
    origin: "Quartzite / USA",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2Hd-6XB_iT_HEsNe-zpsm568tGpRE5Y6k1mdoHQRC0oZoI_0TGIn1VZM1CeBl54i8nOnkVNFeQMncZKtQEoemJykZIWyZTZHn620opewgek1qz5fOOtI8OCV2-X8eiDPPQGuZ7lsSH_TmxGeuoNR3-nH4jNZgeAufhzoIh7_dFgmNkZgB1HOTT2BJMrZlxdaBHD0ls5M3B2i3uUWSIQ9NEpMRqpH1ZYQt0zciZDV31OLTNnldup9phehkS__hQ1Z2U8PLBV_xc7EZ",
    featured: false,
    category: "Quartzite"
  }
];

const CATEGORIES = ["All Stones", "Marble", "Granite", "Quartzite"];

export default function Collection() {
  const [activeCategory, setActiveCategory] = useState("All Stones");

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
          {CATEGORIES.map((cat) => (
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
        {STONES.filter(s => activeCategory === "All Stones" || s.category === activeCategory).map((stone) => (
          <motion.div
            layout
            key={stone.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            onClick={() => alert(`Viewing details for ${stone.name}`)}
            className={`group cursor-pointer ${stone.featured ? 'sm:col-span-2 lg:col-span-8' : 'lg:col-span-4'}`}
          >
            <div className="relative overflow-hidden mb-6 bg-stone-100 aspect-[4/3] lg:aspect-auto border border-editorial-border">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
                alt={stone.name} 
                className={`w-full object-cover transition-opacity group-hover:opacity-90 ${stone.featured ? 'lg:aspect-[16/9]' : 'aspect-square'}`}
                src={stone.image}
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
