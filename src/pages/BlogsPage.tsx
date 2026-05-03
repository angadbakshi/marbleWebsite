import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { BlogListStructuredData } from '../components/StructuredData';
import { useSiteSettings } from '../context/SiteSettings';

interface Blog {
  id: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  coverImage?: string;
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const s = useSiteSettings();
  const seoTitle = s.seo?.pages?.blog?.title || s.seo?.defaultTitle;
  const seoDesc = s.seo?.pages?.blog?.description || s.seo?.defaultDescription;

  useEffect(() => {
    fetch('/api/blogs')
      .then(r => r.json())
      .then(data => { setBlogs(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white flex flex-col">
      <SEOHead title={seoTitle} description={seoDesc} ogImage={s.seo?.defaultOgImage} canonicalPath="/blog" />
      <BlogListStructuredData blogs={blogs} />
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 py-24">

        <div className="mb-20 border-b border-stone-200 pb-12">
          <span className="font-sans text-stone-400 font-bold mb-4 block uppercase text-[9px] tracking-[0.4em]">
            Stone Archive
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-stone-900 italic tracking-tight">
            Journal
          </h1>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-24">
            <span className="font-sans text-stone-400 text-[10px] uppercase tracking-[0.4em]">Loading…</span>
          </div>
        )}

        <div className="divide-y divide-stone-200">
          {blogs.map(blog => (
            <article
              key={blog.id}
              onClick={() => navigate(`/blog/${blog.id}`)}
              className="group py-12 cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-6 items-start hover:opacity-70 transition-opacity"
            >
              <div className="md:col-span-2">
                <span className="font-sans text-stone-400 text-[9px] font-bold uppercase tracking-[0.3em]">
                  {new Date(blog.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <div className="md:col-span-7">
                <h2 className="font-serif text-2xl md:text-3xl italic text-stone-900 mb-3 tracking-tight">
                  {blog.title}
                </h2>
                <p className="font-sans text-stone-500 leading-relaxed text-base font-light">
                  {blog.excerpt}
                </p>
                <span className="inline-block mt-4 font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-transparent group-hover:border-stone-400 transition-all">
                  Read Article
                </span>
              </div>
              {blog.coverImage ? (
                <div className="md:col-span-2 overflow-hidden">
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              ) : (
                <div className="md:col-span-2" />
              )}
              <div className="md:col-span-1 flex justify-end pt-1">
                <ArrowUpRight size={20} strokeWidth={1} className="text-stone-300 group-hover:text-black transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1 duration-300" />
              </div>
            </article>
          ))}
        </div>

        {!loading && blogs.length === 0 && (
          <div className="py-24 text-center">
            <span className="font-sans text-stone-400 text-[10px] uppercase tracking-[0.4em]">No articles yet.</span>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
