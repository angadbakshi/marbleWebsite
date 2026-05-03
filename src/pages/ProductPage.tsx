import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloater from '../components/WhatsAppFloater';
import ContactSection from '../components/ContactSection';
import SEOHead from '../components/SEOHead';
import { ProductStructuredData } from '../components/StructuredData';
import { useSiteSettings } from '../context/SiteSettings';

interface Product {
  id: string;
  name: string;
  origin: string;
  category: string;
  featured: boolean;
  images: string[];
  videos: string[];
  description: string;
  finish: string;
  thickness: string;
  slabSize: string;
  applications: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  seoImage?: string;
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const s = useSiteSettings();

  function getYouTubeEmbedUrl(url: string): string | null {
    try {
      const u = new URL(url);
      let videoId: string | null = null;
      if (u.hostname === 'youtu.be') {
        videoId = u.pathname.slice(1).split('?')[0];
      } else if (u.hostname.includes('youtube.com')) {
        if (u.pathname === '/watch') {
          videoId = u.searchParams.get('v');
        } else if (u.pathname.startsWith('/embed/')) {
          videoId = u.pathname.split('/embed/')[1].split('?')[0];
        } else if (u.pathname.startsWith('/shorts/')) {
          videoId = u.pathname.split('/shorts/')[1].split('?')[0];
        }
      }
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    } catch {
      return null;
    }
  }

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(data => { setProduct(data); setActiveIdx(0); setLoading(false); })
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
      <SEOHead
        title={product.seoTitle || `${product.name} | ${s.seo?.siteName || s.brand.name}`}
        description={product.seoDescription || product.description || s.seo?.defaultDescription}
        keywords={product.seoKeywords}
        ogImage={product.seoImage || product.images?.[0] || s.seo?.defaultOgImage}
        ogType="website"
        canonicalPath={`/products/${product.id}`}
      />
      <ProductStructuredData product={product} />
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
          {/* Image gallery */}
          <div className="flex flex-col gap-3">
            <div className="relative overflow-hidden bg-stone-100 aspect-[4/3] border border-stone-200">
              {product.images.length > 0 ? (
                <img
                  key={activeIdx}
                  src={product.images[activeIdx]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-sans text-stone-300 text-xs uppercase tracking-widest">No image</span>
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIdx(i)}
                    className={`flex-shrink-0 w-16 h-16 border-2 overflow-hidden transition-all ${i === activeIdx ? 'border-stone-900' : 'border-transparent opacity-50 hover:opacity-80'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {product.videos?.length > 0 && (
              <div className="flex flex-col gap-4 mt-2">
                <span className="font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400">Video{product.videos.length > 1 ? 's' : ''}</span>
                {product.videos.map((vid, i) => {
                  const embedUrl = getYouTubeEmbedUrl(vid);
                  return embedUrl ? (
                    <div key={i} className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                      <iframe
                        src={embedUrl}
                        title={`Product video ${i + 1}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full border border-stone-200"
                      />
                    </div>
                  ) : (
                    <video
                      key={i}
                      src={vid}
                      controls
                      playsInline
                      className="w-full border border-stone-200 bg-black"
                    />
                  );
                })}
              </div>
            )}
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
