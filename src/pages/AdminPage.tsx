import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Pencil, Trash2, X, Check, LogOut, Package, BookOpen, Mail, Users } from 'lucide-react';

// ---- Types ----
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
}

interface Blog {
  id: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
}

interface Enquiry {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectInterest: string;
  message: string;
  submittedAt: string;
}

interface Subscriber {
  email: string;
  subscribedAt: string;
}

const BLANK_PRODUCT: Omit<Product, 'id'> = {
  name: '', origin: '', category: 'Marble', featured: false,
  images: [], videos: [], description: '', finish: '', thickness: '', slabSize: '', applications: '',
};

const BLANK_BLOG: Omit<Blog, 'id'> = {
  title: '', date: new Date().toISOString().split('T')[0], author: '',
  excerpt: '', content: '',
};

// ---- API helpers ----
function authHeaders(token: string) {
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };
}

async function apiFetch(url: string, options?: RequestInit) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

// ---- Sub-components ----
function LoginPage({ onLogin }: { onLogin: (token: string) => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      localStorage.setItem('cms_token', data.token);
      onLogin(data.token);
    } catch (err: any) {
      setError(err.message || 'Invalid password');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white flex items-center justify-center">
      <div className="w-full max-w-sm px-8">
        <div className="mb-10 text-center">
          <div className="text-2xl font-serif italic tracking-tighter text-stone-900 mb-1">stone.</div>
          <p className="font-sans text-[9px] uppercase tracking-[0.4em] text-stone-400">CMS Admin</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full border border-stone-200 bg-white px-4 py-3 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400"
              placeholder="Enter admin password"
              required
            />
          </div>
          {error && <p className="font-sans text-xs text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full border border-stone-900 text-stone-900 py-3 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all disabled:opacity-40"
          >
            {loading ? 'Signing In…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ---- Product Form ----
function ProductForm({
  initial, token, onSave, onCancel,
}: {
  initial?: Product;
  token: string;
  onSave: () => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Omit<Product, 'id'>>(initial ? { ...initial } : { ...BLANK_PRODUCT });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  function addImage(url: string) {
    if (!url.trim()) return;
    setForm(f => ({ ...f, images: [...f.images, url.trim()] }));
  }

  function removeImage(idx: number) {
    setForm(f => ({ ...f, images: f.images.filter((_, i) => i !== idx) }));
  }

  function addVideo(url: string) {
    if (!url.trim()) return;
    setForm(f => ({ ...f, videos: [...(f.videos ?? []), url.trim()] }));
  }

  function removeVideo(idx: number) {
    setForm(f => ({ ...f, videos: (f.videos ?? []).filter((_, i) => i !== idx) }));
  }

  function handleDragStart(idx: number) {
    setDragIdx(idx);
  }

  function handleDragOver(e: React.DragEvent, idx: number) {
    e.preventDefault();
    if (dragIdx === null || dragIdx === idx) return;
    setForm(f => {
      const imgs = [...f.images];
      const [moved] = imgs.splice(dragIdx, 1);
      imgs.splice(idx, 0, moved);
      return { ...f, images: imgs };
    });
    setDragIdx(idx);
  }

  function handleDragEnd() {
    setDragIdx(null);
  }

  function set(field: string, value: any) {
    setForm(f => ({ ...f, [field]: value }));
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setUploading(true);
    setError('');
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append('image', file);
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: fd,
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({ error: 'Upload failed' }));
          throw new Error(err.error || 'Upload failed');
        }
        const { url } = await res.json();
        addImage(url);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  async function handleVideoFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setUploadingVideo(true);
    setError('');
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append('video', file);
        const res = await fetch('/api/upload/video', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: fd,
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({ error: 'Upload failed' }));
          throw new Error(err.error || 'Upload failed');
        }
        const { url } = await res.json();
        addVideo(url);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploadingVideo(false);
      e.target.value = '';
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (initial) {
        await apiFetch(`/api/products/${initial.id}`, {
          method: 'PUT',
          headers: authHeaders(token),
          body: JSON.stringify(form),
        });
      } else {
        await apiFetch('/api/products', {
          method: 'POST',
          headers: authHeaders(token),
          body: JSON.stringify(form),
        });
      }
      onSave();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const fieldClass = "w-full border border-stone-200 bg-white px-3 py-2 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400";
  const labelClass = "block font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Name *</label>
          <input type="text" value={form.name} onChange={e => set('name', e.target.value)} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Origin (e.g. Marble / Italy)</label>
          <input type="text" value={form.origin} onChange={e => set('origin', e.target.value)} className={fieldClass} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-1.5">Category</label>
          <select
            value={form.category}
            onChange={e => set('category', e.target.value)}
            className="w-full border border-stone-200 bg-white px-3 py-2 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400"
          >
            {['Marble', 'Granite', 'Quartzite', 'Limestone', 'Other'].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 cursor-pointer font-sans text-sm text-stone-600">
            <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)} className="w-4 h-4" />
            Featured (large card)
          </label>
        </div>
      </div>

      {/* Images */}
      <div>
        <label className={labelClass}>Images <span className="normal-case font-normal text-stone-300">(first = featured · drag to reorder)</span></label>

        {/* Draggable thumbnails */}
        {form.images.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {form.images.map((img, i) => (
              <div
                key={i}
                draggable
                onDragStart={() => handleDragStart(i)}
                onDragOver={e => handleDragOver(e, i)}
                onDragEnd={handleDragEnd}
                className={`relative group cursor-grab active:cursor-grabbing border-2 overflow-hidden transition-all ${
                  dragIdx === i ? 'opacity-40 scale-95' : 'opacity-100'
                } ${i === 0 ? 'border-stone-900' : 'border-stone-200'}`}
                style={{ width: 72, height: 72 }}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
                {i === 0 && (
                  <span className="absolute bottom-0 left-0 right-0 bg-stone-900/80 text-white text-[8px] font-bold uppercase tracking-wider text-center py-0.5">
                    Featured
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-0.5 right-0.5 bg-white/90 text-stone-600 hover:text-red-600 rounded-full w-4 h-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs leading-none"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add via URL */}
        <div className="flex gap-2 mb-2">
          <input
            type="url"
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addImage(urlInput); setUrlInput(''); } }}
            placeholder="Paste image URL and press Enter or Add"
            className="flex-1 border border-stone-200 bg-white px-3 py-2 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400"
          />
          <button
            type="button"
            onClick={() => { addImage(urlInput); setUrlInput(''); }}
            className="border border-stone-300 px-3 py-2 font-sans text-[10px] font-bold uppercase tracking-widest text-stone-600 hover:border-stone-600 transition-colors"
          >
            Add
          </button>
        </div>

        {/* Add via file upload */}
        <label className={`flex items-center justify-center w-full border-2 border-dashed border-stone-200 bg-stone-50 px-4 py-4 cursor-pointer hover:border-stone-400 transition-colors ${
          uploading ? 'opacity-50 pointer-events-none' : ''
        }`}>
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple className="sr-only" onChange={handleFileChange} />
          <span className="font-sans text-xs text-stone-400 text-center">
            {uploading ? 'Uploading…' : 'Click to upload image(s) — JPEG, PNG, WebP, max 10 MB each'}
          </span>
        </label>
      </div>

      {/* Videos */}
      <div>
        <label className={labelClass}>Videos <span className="normal-case font-normal text-stone-300">(MP4, MOV, WebM — max 200 MB)</span></label>

        {(form.videos ?? []).length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {(form.videos ?? []).map((vid, i) => (
              <div key={i} className="relative group border border-stone-200 bg-stone-50 flex items-center gap-2 px-3 py-2 max-w-full">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-stone-400 shrink-0"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                <span className="font-sans text-xs text-stone-500 truncate max-w-[180px]">{vid.split('/').pop()}</span>
                <button
                  type="button"
                  onClick={() => removeVideo(i)}
                  className="text-stone-300 hover:text-red-500 transition-colors ml-1 text-sm leading-none"
                >×</button>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-2 mb-2">
          <input
            type="url"
            value={videoUrlInput}
            onChange={e => setVideoUrlInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addVideo(videoUrlInput); setVideoUrlInput(''); } }}
            placeholder="Paste video URL and press Enter or Add"
            className="flex-1 border border-stone-200 bg-white px-3 py-2 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400"
          />
          <button
            type="button"
            onClick={() => { addVideo(videoUrlInput); setVideoUrlInput(''); }}
            className="border border-stone-300 px-3 py-2 font-sans text-[10px] font-bold uppercase tracking-widest text-stone-600 hover:border-stone-600 transition-colors"
          >
            Add
          </button>
        </div>

        <label className={`flex items-center justify-center w-full border-2 border-dashed border-stone-200 bg-stone-50 px-4 py-4 cursor-pointer hover:border-stone-400 transition-colors ${uploadingVideo ? 'opacity-50 pointer-events-none' : ''}`}>
          <input type="file" accept="video/mp4,video/quicktime,video/webm,video/x-msvideo" multiple className="sr-only" onChange={handleVideoFileChange} />
          <span className="font-sans text-xs text-stone-400 text-center">
            {uploadingVideo ? 'Uploading…' : 'Click to upload video(s) — MP4, MOV, WebM, max 200 MB each'}
          </span>
        </label>
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea rows={4} value={form.description} onChange={e => set('description', e.target.value)} className={`${fieldClass} resize-y`} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Finish (e.g. Polished, Honed)</label>
          <input type="text" value={form.finish} onChange={e => set('finish', e.target.value)} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Thickness (e.g. 20mm, 30mm)</label>
          <input type="text" value={form.thickness} onChange={e => set('thickness', e.target.value)} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Slab Size (e.g. 280 x 160 cm)</label>
          <input type="text" value={form.slabSize} onChange={e => set('slabSize', e.target.value)} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Applications</label>
          <input type="text" value={form.applications} onChange={e => set('applications', e.target.value)} className={fieldClass} />
        </div>
      </div>
      {error && <p className="font-sans text-xs text-red-500">{error}</p>}
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving || uploading || uploadingVideo} className="flex items-center gap-2 border border-stone-900 text-stone-900 px-6 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all disabled:opacity-40">
          <Check size={14} />{saving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onCancel} className="flex items-center gap-2 border border-stone-200 text-stone-500 px-6 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase hover:border-stone-400 transition-all">
          <X size={14} />Cancel
        </button>
      </div>
    </form>
  );
}

// ---- Blog Form ----
function BlogForm({
  initial, token, onSave, onCancel,
}: {
  initial?: Blog;
  token: string;
  onSave: () => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Omit<Blog, 'id'>>(initial ? { ...initial } : { ...BLANK_BLOG });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function set(field: string, value: any) {
    setForm(f => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (initial) {
        await apiFetch(`/api/blogs/${initial.id}`, {
          method: 'PUT',
          headers: authHeaders(token),
          body: JSON.stringify(form),
        });
      } else {
        await apiFetch('/api/blogs', {
          method: 'POST',
          headers: authHeaders(token),
          body: JSON.stringify(form),
        });
      }
      onSave();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-1.5">Title *</label>
        <input value={form.title} onChange={e => set('title', e.target.value)} required className="w-full border border-stone-200 bg-white px-3 py-2 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-1.5">Date</label>
          <input type="date" value={form.date} onChange={e => set('date', e.target.value)} className="w-full border border-stone-200 bg-white px-3 py-2 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400" />
        </div>
        <div>
          <label className="block font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-1.5">Author</label>
          <input value={form.author} onChange={e => set('author', e.target.value)} className="w-full border border-stone-200 bg-white px-3 py-2 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400" />
        </div>
      </div>
      <div>
        <label className="block font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-1.5">Excerpt (short summary)</label>
        <textarea rows={2} value={form.excerpt} onChange={e => set('excerpt', e.target.value)} className="w-full border border-stone-200 bg-white px-3 py-2 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400 resize-y" />
      </div>
      <div>
        <label className="block font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-1.5">Content (separate paragraphs with a blank line)</label>
        <textarea rows={12} value={form.content} onChange={e => set('content', e.target.value)} className="w-full border border-stone-200 bg-white px-3 py-2 font-sans text-sm text-stone-800 focus:outline-none focus:border-stone-400 resize-y" />
      </div>
      {error && <p className="font-sans text-xs text-red-500">{error}</p>}
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="flex items-center gap-2 border border-stone-900 text-stone-900 px-6 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all disabled:opacity-40">
          <Check size={14} />{saving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onCancel} className="flex items-center gap-2 border border-stone-200 text-stone-500 px-6 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase hover:border-stone-400 transition-all">
          <X size={14} />Cancel
        </button>
      </div>
    </form>
  );
}

// ---- Main Admin Page ----
export default function AdminPage() {
  const navigate = useNavigate();
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('cms_token'));
  const [tab, setTab] = useState<'products' | 'blogs' | 'enquiries' | 'subscribers'>('products');

  const [products, setProducts] = useState<Product[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  const [editingProduct, setEditingProduct] = useState<Product | 'new' | null>(null);
  const [editingBlog, setEditingBlog] = useState<Blog | 'new' | null>(null);

  const [deleteConfirm, setDeleteConfirm] = useState<{ type: 'product' | 'blog' | 'enquiry' | 'subscriber'; id: string } | null>(null);

  function logout() {
    localStorage.removeItem('cms_token');
    setToken(null);
  }

  function loadProducts() {
    fetch('/api/products').then(r => r.json()).then(setProducts).catch(() => {});
  }

  function loadBlogs() {
    fetch('/api/blogs').then(r => r.json()).then(setBlogs).catch(() => {});
  }

  function loadEnquiries(t: string) {
    fetch('/api/enquiries', { headers: { Authorization: `Bearer ${t}` } })
      .then(r => r.json()).then(setEnquiries).catch(() => {});
  }

  function loadSubscribers(t: string) {
    fetch('/api/subscribers', { headers: { Authorization: `Bearer ${t}` } })
      .then(r => r.json()).then(setSubscribers).catch(() => {});
  }

  useEffect(() => {
    if (token) { loadProducts(); loadBlogs(); loadEnquiries(token); loadSubscribers(token); }
  }, [token]);

  async function deleteItem(type: 'product' | 'blog' | 'enquiry' | 'subscriber', id: string) {
    if (!token) return;
    const urlMap = {
      product: `/api/products/${id}`,
      blog: `/api/blogs/${id}`,
      enquiry: `/api/enquiries/${id}`,
      subscriber: `/api/subscribers/${encodeURIComponent(id)}`,
    };
    await apiFetch(urlMap[type], { method: 'DELETE', headers: authHeaders(token) });
    if (type === 'product') loadProducts();
    else if (type === 'blog') loadBlogs();
    else if (type === 'enquiry') loadEnquiries(token);
    else loadSubscribers(token);
    setDeleteConfirm(null);
  }

  if (!token) return <LoginPage onLogin={setToken} />;

  return (
    <div className="min-h-screen bg-[#FAF9F6] border-[16px] border-white">
      {/* Header */}
      <header className="border-b border-stone-200 bg-[#FAF9F6] sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/')} className="text-xl font-serif italic tracking-tighter text-stone-900">stone.</button>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 hidden sm:block">CMS</span>
          </div>
          <button onClick={logout} className="flex items-center gap-2 font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 hover:text-black transition-colors">
            <LogOut size={14} />Sign Out
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Tabs */}
        <div className="flex gap-8 border-b border-stone-200 mb-10">
          {(['products', 'blogs', 'enquiries', 'subscribers'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex items-center gap-2 pb-3 font-sans text-[10px] font-bold uppercase tracking-[0.3em] border-b-2 -mb-px transition-colors ${tab === t ? 'border-black text-black' : 'border-transparent text-stone-400 hover:text-black'}`}
            >
              {t === 'products' ? <Package size={14} /> : t === 'blogs' ? <BookOpen size={14} /> : t === 'enquiries' ? <Mail size={14} /> : <Users size={14} />}
              {t}
              {t === 'enquiries' && enquiries.length > 0 && <span className="ml-1 bg-stone-900 text-white text-[8px] rounded-full px-1.5 py-0.5">{enquiries.length}</span>}
              {t === 'subscribers' && subscribers.length > 0 && <span className="ml-1 bg-stone-900 text-white text-[8px] rounded-full px-1.5 py-0.5">{subscribers.length}</span>}
            </button>
          ))}
        </div>

        {/* Products Tab */}
        {tab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl italic text-stone-900">Products <span className="font-sans text-sm not-italic text-stone-400 ml-2">{products.length}</span></h2>
              <button
                onClick={() => setEditingProduct('new')}
                className="flex items-center gap-2 border border-stone-900 text-stone-900 px-5 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all"
              >
                <Plus size={14} />Add Product
              </button>
            </div>

            {editingProduct && (
              <div className="border border-stone-200 bg-white p-6 mb-8">
                <h3 className="font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-6">
                  {editingProduct === 'new' ? 'New Product' : `Edit — ${(editingProduct as Product).name}`}
                </h3>
                <ProductForm
                  initial={editingProduct === 'new' ? undefined : editingProduct as Product}
                  token={token}
                  onSave={() => { setEditingProduct(null); loadProducts(); }}
                  onCancel={() => setEditingProduct(null)}
                />
              </div>
            )}

            <div className="space-y-2">
              {products.map(p => (
                <div key={p.id} className="flex items-center gap-4 border border-stone-200 bg-white px-5 py-4 group">
                  <img src={p.images?.[0] ?? ''} alt={p.name} className="w-12 h-12 object-cover flex-shrink-0 bg-stone-100" />
                  <div className="flex-1 min-w-0">
                    <div className="font-serif text-base italic text-stone-900 truncate">{p.name}</div>
                    <div className="font-sans text-[9px] text-stone-400 uppercase tracking-[0.2em]">{p.category} · {p.origin}</div>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setEditingProduct(p)} className="p-2 text-stone-400 hover:text-black transition-colors"><Pencil size={14} /></button>
                    <button onClick={() => setDeleteConfirm({ type: 'product', id: p.id })} className="p-2 text-stone-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Blogs Tab */}
        {tab === 'blogs' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl italic text-stone-900">Articles <span className="font-sans text-sm not-italic text-stone-400 ml-2">{blogs.length}</span></h2>
              <button
                onClick={() => setEditingBlog('new')}
                className="flex items-center gap-2 border border-stone-900 text-stone-900 px-5 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all"
              >
                <Plus size={14} />New Article
              </button>
            </div>

            {editingBlog && (
              <div className="border border-stone-200 bg-white p-6 mb-8">
                <h3 className="font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-6">
                  {editingBlog === 'new' ? 'New Article' : `Edit — ${(editingBlog as Blog).title}`}
                </h3>
                <BlogForm
                  initial={editingBlog === 'new' ? undefined : editingBlog as Blog}
                  token={token}
                  onSave={() => { setEditingBlog(null); loadBlogs(); }}
                  onCancel={() => setEditingBlog(null)}
                />
              </div>
            )}

            <div className="space-y-2">
              {blogs.map(b => (
                <div key={b.id} className="flex items-start gap-4 border border-stone-200 bg-white px-5 py-4 group">
                  <div className="flex-1 min-w-0">
                    <div className="font-serif text-base italic text-stone-900">{b.title}</div>
                    <div className="font-sans text-[9px] text-stone-400 uppercase tracking-[0.2em] mt-0.5">
                      {new Date(b.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      {b.author && ` · ${b.author}`}
                    </div>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5">
                    <button onClick={() => setEditingBlog(b)} className="p-2 text-stone-400 hover:text-black transition-colors"><Pencil size={14} /></button>
                    <button onClick={() => setDeleteConfirm({ type: 'blog', id: b.id })} className="p-2 text-stone-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* Enquiries Tab */}
        {tab === 'enquiries' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl italic text-stone-900">Enquiries <span className="font-sans text-sm not-italic text-stone-400 ml-2">{enquiries.length}</span></h2>
            </div>
            <div className="space-y-2">
              {enquiries.length === 0 && (
                <p className="font-sans text-sm text-stone-400 py-8 text-center">No enquiries yet.</p>
              )}
              {[...enquiries].reverse().map(eq => (
                <div key={eq.id} className="border border-stone-200 bg-white px-5 py-4 group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="font-serif text-base italic text-stone-900">{eq.firstName} {eq.lastName}</div>
                      <div className="font-sans text-[9px] text-stone-400 uppercase tracking-[0.2em] mt-0.5">
                        {eq.email}{eq.phone ? ` · ${eq.phone}` : ''} · {eq.projectInterest}
                      </div>
                      {eq.message && <p className="font-sans text-sm text-stone-500 mt-2 font-light">{eq.message}</p>}
                      <div className="font-sans text-[9px] text-stone-300 mt-2">
                        {new Date(eq.submittedAt).toLocaleString('en-GB')}
                      </div>
                    </div>
                    <button onClick={() => setDeleteConfirm({ type: 'enquiry', id: String(eq.id) })} className="p-2 text-stone-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 mt-0.5 flex-shrink-0">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Subscribers Tab */}
        {tab === 'subscribers' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl italic text-stone-900">Subscribers <span className="font-sans text-sm not-italic text-stone-400 ml-2">{subscribers.length}</span></h2>
            </div>
            <div className="space-y-2">
              {subscribers.length === 0 && (
                <p className="font-sans text-sm text-stone-400 py-8 text-center">No subscribers yet.</p>
              )}
              {[...subscribers].reverse().map(sub => (
                <div key={sub.email} className="flex items-center gap-4 border border-stone-200 bg-white px-5 py-4 group">
                  <div className="flex-1 min-w-0">
                    <div className="font-sans text-sm text-stone-700">{sub.email}</div>
                    <div className="font-sans text-[9px] text-stone-300 mt-0.5">
                      {new Date(sub.subscribedAt).toLocaleString('en-GB')}
                    </div>
                  </div>
                  <button onClick={() => setDeleteConfirm({ type: 'subscriber', id: sub.email })} className="p-2 text-stone-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-stone-200 p-8 max-w-sm w-full">
            <h3 className="font-serif text-xl italic text-stone-900 mb-3">Delete this item?</h3>
            <p className="font-sans text-sm text-stone-500 mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => deleteItem(deleteConfirm.type, deleteConfirm.id)}
                className="flex-1 border border-red-500 text-red-500 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-red-500 hover:text-white transition-all"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 border border-stone-200 text-stone-500 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase hover:border-stone-400 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
