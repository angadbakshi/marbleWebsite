import { MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

export default function ContactSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#FAF9F6] border-t border-editorial-border" id="contact">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-[1px] bg-black opacity-30"></div>
            <span className="font-sans text-stone-400 font-bold uppercase text-[9px] tracking-[0.4em]">Get In Touch</span>
          </div>
          <h2 className="font-serif text-[42px] text-editorial-text mb-8 italic tracking-tighter leading-tight">Request a Private <br/> Consultation</h2>
          <p className="font-sans text-editorial-text/60 leading-relaxed text-lg font-light mb-12 max-w-md">
            Visit our showrooms or request a specialized technical quote for your upcoming project. 
            Our consultants are available globally.
          </p>
          
          <div className="space-y-8">
            <ContactInfo icon={<MapPin size={16} strokeWidth={1.5} />} text="124 Archival Way, London EC1V" />
            <ContactInfo icon={<Phone size={16} strokeWidth={1.5} />} text="+44 (0) 20 7946 0123" />
            <ContactInfo 
              icon={<Mail size={16} strokeWidth={1.5} />} 
              text="concierge@archivalstone.com" 
              isLink 
              href="mailto:concierge@archivalstone.com" 
            />
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white p-10 md:p-16 border border-editorial-border shadow-2xl"
        >
          <form onSubmit={(e) => { e.preventDefault(); alert('Request sent'); }} className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div className="space-y-3">
                <label className="font-sans text-[9px] font-bold text-black/30 uppercase tracking-[0.3em]">First Name</label>
                <input 
                  type="text" 
                  placeholder="John" 
                  className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text placeholder:text-stone-300 transition-colors"
                  required 
                />
              </div>
              <div className="space-y-3">
                <label className="font-sans text-[9px] font-bold text-black/30 uppercase tracking-[0.3em]">Last Name</label>
                <input 
                  type="text" 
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
                placeholder="john@example.com" 
                className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text placeholder:text-stone-300 transition-colors"
                required 
              />
            </div>
            
            <div className="space-y-3">
              <label className="font-sans text-[9px] font-bold text-black/30 uppercase tracking-[0.3em]">Project Interest</label>
              <select className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text appearance-none cursor-pointer">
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
                placeholder="Tell us about your project..." 
                className="w-full border-b border-editorial-border border-x-0 border-t-0 bg-transparent px-0 py-3 focus:ring-0 focus:border-black font-sans text-editorial-text placeholder:text-stone-300 resize-none transition-colors"
                required
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-editorial-text text-white py-6 font-sans font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-stone-800 transition-all"
            >
              Send Request &rarr;
            </button>
          </form>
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
