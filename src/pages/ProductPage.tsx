import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloater from '../components/WhatsAppFloater';
import ContactSection from '../components/ContactSection';

interface Product {
  id: string;
  name: string;
  origin: string;
  category: string;
  featured: boolean;
  image: string;
  description: string;
  finish: string;
  thickness: string;
  slabSize: string;
  applications: string;
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(data => { setProduct(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <span className="font-sans text-stone-400 text-[10px] uppercase tracking-[0.4em]">Loading…</span>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product || (product as any).error) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <span className="font-serif text-2xl">Product not found.</span>
          <button onClick={() => navigate('/')} className="text-[10px] font-bold uppercase tracking-[0.3em] border-b border-black">Back to Collection</button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white flex flex-col relative">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 py-16">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-stone-400 hover:text-black transition-colors mb-12 font-sans text-[10px] font-bold uppercase tracking-[0.3em]"
        >
          <ArrowLeft size={14} strokeWidth={2} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Image */}
          <div className="relative overflow-hidden bg-stone-100 aspect-[4/3] border border-stone-200">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <span className="font-sans text-stone-400 font-bold mb-3 block uppercase text-[9px] tracking-[0.4em]">
              {product.category}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-stone-900 italic tracking-tight mb-2">
              {product.name}
            </h1>
            <p className="font-sans text-stone-400 text-sm mb-8">{product.origin}</p>

            <p className="font-sans text-stone-600 leading-relaxed text-base font-light mb-12">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-6 border-t border-stone-200 pt-8 mb-10">
              {product.finish && (
                <div>
                  <span className="font-sans text-stone-400 text-[9px] font-bold uppercase tracking-[0.3em] block mb-1">Finish</span>
                  <span className="font-sans text-stone-700 text-sm">{product.finish}</span>
                </div>
              )}
              {product.thickness && (
                <div>
                  <span className="font-sans text-stone-400 text-[9px] font-bold uppercase tracking-[0.3em] block mb-1">Thickness</span>
                  <span className="font-sans text-stone-700 text-sm">{product.thickness}</span>
                </div>
              )}
              {product.slabSize && (
                <div>
                  <span className="font-sans text-stone-400 text-[9px] font-bold uppercase tracking-[0.3em] block mb-1">Slab Size</span>
                  <span className="font-sans text-stone-700 text-sm">{product.slabSize}</span>
                </div>
              )}
              {product.applications && (
                <div>
                  <span className="font-sans text-stone-400 text-[9px] font-bold uppercase tracking-[0.3em] block mb-1">Applications</span>
                  <span className="font-sans text-stone-700 text-sm">{product.applications}</span>
                </div>
              )}
            </div>

            <a
              href="#contact"
              className="self-start border border-stone-900 text-stone-900 px-10 py-4 text-[10px] font-bold tracking-[0.2em] hover:bg-black hover:text-white transition-all uppercase"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </main>
      <ContactSection />
      <Footer />
      <WhatsAppFloater />
    </div>
  );
}
