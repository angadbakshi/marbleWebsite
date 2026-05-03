import { MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useState } from 'react';
import { useSiteSettings } from '../context/SiteSettings';

export default function ContactSection() {
  const s = useSiteSettings();
  const headlineLines = s.contact.headline.split('\n');
  const bodyLines = s.contact.body.split('\n');

  const [formData, setFormData] = React.useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    projectInterest: 'Residential Countertops',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error();
      setStatus('sent');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', projectInterest: 'Residential Countertops', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section data-cms-section className="py-24 px-6 md:px-12 bg-[#FAF9F6] border-t border-editorial-border" id="contact">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-[1px] bg-black opacity-30"></div>
            <span className="font-sans text-stone-400 font-bold uppercase text-[9px] tracking-[0.4em]">{s.contact.badge}</span>
          </div>
          <h2 className="font-serif text-[42px] text-editorial-text mb-8 italic tracking-tighter leading-tight">
            {headlineLines.map((line, i) => (
              <span key={i}>{line}{i < headlineLines.length - 1 && <br />}</span>
            ))}
          </h2>
          <p className="font-sans text-editorial-text/60 leading-relaxed text-lg font-light mb-12 max-w-md">
            {bodyLines.map((line, i) => (
              <span key={i}>{line}{i < bodyLines.length - 1 && <br />}</span>
            ))}
          </p>
          
          <div className="space-y-8">
            <ContactInfo icon={<MapPin size={16} strokeWidth={1.5} />} text={s.contact.address} />
            <ContactInfo icon={<Phone size={16} strokeWidth={1.5} />} text={s.contact.phone} />
            <ContactInfo 
              icon={<Mail size={16} strokeWidth={1.5} />} 
              text={s.contact.email}
              isLink 
              href={`mailto:${s.contact.email}`}
            />
          </div>

          {s.contact.mapsEmbedUrl && (
            <div className="mt-12 relative overflow-hidden border border-editorial-border">
              {/* Grayscale map embed */}
              <div className="relative" style={{ paddingBottom: '56%' }}>
                <iframe
                  src={s.contact.mapsEmbedUrl}
                  className="absolute inset-0 w-full h-full"
                  style={{ filter: 'grayscale(1) contrast(1.05) brightness(0.97)', border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location map"
                />
              </div>
              {/* Subtle corner label */}
              <div className="absolute bottom-0 left-0 bg-[#FAF9F6]/90 backdrop-blur-sm px-3 py-2 border-t border-r border-editorial-border">
                <span className="font-sans text-[9px] font-bold uppercase tracking-[0.35em] text-stone-500 flex items-center gap-1.5">
                  <MapPin size={9} strokeWidth={2} />
                  {s.contact.address}
                </span>
              </div>
            </div>
          )}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white p-10 md:p-16 border border-editorial-border shadow-2xl"
        >
          {status === 'sent' ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center py-12 gap-6"
            >
              <div className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 10l5 5 7-8" stroke="#1c1917" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div>
                <h3 className="font-serif text-2xl italic text-stone-900 mb-2">Thank you for reaching out.</h3>
                <p className="font-sans text-stone-400 text-sm font-light leading-relaxed max-w-xs mx-auto">
                  We've received your request and will be in touch shortly.
                </p>
              </div>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-transparent hover:border-stone-400 hover:text-black transition-all"
              >
                Send another request
              </button>
            </motion.div>
          ) : (
          <form onSubmit={handleSubmit} className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div className="space-y-3">
                <label className="font-sans text-[9px] font-bold text-black/30 uppercase tracking-[0.3em]">First Name</label>
                <input 
                  type="text" 
                  name="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="John" 
                  className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text placeholder:text-stone-300 transition-colors"
                  required 
                />
              </div>
              <div className="space-y-3">
                <label className="font-sans text-[9px] font-bold text-black/30 uppercase tracking-[0.3em]">Last Name</label>
                <input 
                  type="text" 
                  name="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Doe" 
                  className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text placeholder:text-stone-300 transition-colors"
                  required 
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="font-sans text-[9px] font-bold text-black/30 uppercase tracking-[0.3em]">Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com" 
                className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text placeholder:text-stone-300 transition-colors"
                required 
              />
            </div>
            
            <div className="space-y-3">
              <label className="font-sans text-[9px] font-bold text-black/30 uppercase tracking-[0.3em]">Phone Number</label>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+44 (0) 20 7946 0123" 
                className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text placeholder:text-stone-300 transition-colors"
                required 
              />
            </div>
            
            <div className="space-y-3">
              <label className="font-sans text-[9px] font-bold text-black/30 uppercase tracking-[0.3em]">Project Interest</label>
              <select 
                name="projectInterest"
                value={formData.projectInterest}
                onChange={(e) => setFormData({ ...formData, projectInterest: e.target.value })}
                className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text appearance-none cursor-pointer"
              >
                <option>Residential Countertops</option>
                <option>Commercial Flooring</option>
                <option>Architectural Façades</option>
                <option>Custom Furniture</option>
              </select>
            </div>
            
            <div className="space-y-3">
              <label className="font-sans text-[9px] font-bold text-black/30 uppercase tracking-[0.3em]">Message</label>
              <textarea 
                rows={3} 
                name="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your project..." 
                className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text placeholder:text-stone-300 resize-none transition-colors"
                required
              ></textarea>
            </div>
            
            <button 
              type="submit"
              disabled={status === 'sending' || status === 'sent'}
              className="w-full bg-editorial-text text-white py-6 font-sans font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-stone-800 transition-all disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Request Sent ✓' : 'Send Request →'}
            </button>
            {status === 'error' && (
              <p className="font-sans text-xs text-red-500 text-center pt-2">Something went wrong. Please try again.</p>
            )}
          </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfo({ icon, text, isLink, href }: { icon: React.ReactNode; text: string; isLink?: boolean; href?: string }) {
  const content = (
    <div className="flex items-center gap-5 text-stone-600 group cursor-pointer">
      <span className="text-stone-400 group-hover:text-black transition-colors">{icon}</span>
      <span className={`font-sans tracking-tight ${isLink ? 'border-b border-transparent group-hover:border-stone-400 pb-0.5 transition-all' : ''}`}>
        {text}
      </span>
    </div>
  );
  
  if (isLink) return <a href={href}>{content}</a>;
  return content;
}
