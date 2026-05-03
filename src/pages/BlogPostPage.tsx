import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { ArticleStructuredData } from '../components/StructuredData';
import { useSiteSettings } from '../context/SiteSettings';

interface Blog {
  id: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
}

export default function BlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const s = useSiteSettings();

  useEffect(() => {
    fetch(`/api/blogs/${id}`)
      .then(r => r.json())
      .then(data => { setBlog(data); setLoading(false); })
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

  if (!blog || (blog as any).error) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <span className="font-serif text-2xl">Article not found.</span>
          <button onClick={() => navigate('/blog')} className="text-[10px] font-bold uppercase tracking-[0.3em] border-b border-black">Back to Journal</button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white flex flex-col">
      <SEOHead
        title={`${blog.title} | ${s.seo?.siteName || s.brand.name}`}
        description={blog.excerpt || s.seo?.defaultDescription}
        ogImage={s.seo?.defaultOgImage}
        ogType="article"
        canonicalPath={`/blog/${blog.id}`}
      />
      <ArticleStructuredData blog={blog} />
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 md:px-12 py-16">

        <button
          onClick={() => navigate('/blog')}
          className="flex items-center gap-2 text-stone-400 hover:text-black transition-colors mb-12 font-sans text-[10px] font-bold uppercase tracking-[0.3em]"
        >
          <ArrowLeft size={14} strokeWidth={2} />
          Journal
        </button>

        <header className="mb-12 border-b border-stone-200 pb-10">
          <span className="font-sans text-stone-400 font-bold mb-3 block uppercase text-[9px] tracking-[0.4em]">
            {new Date(blog.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}
            {blog.author && ` · ${blog.author}`}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl italic text-stone-900 tracking-tight leading-tight">
            {blog.title}
          </h1>
        </header>

        <div className="font-sans text-stone-600 text-base leading-relaxed space-y-6">
          {blog.content.split('\n\n').map((para, i) => (
            <p key={i} className="font-light">{para}</p>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
