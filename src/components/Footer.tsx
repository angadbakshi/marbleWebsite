import { Globe, Share2, Mail, MessageSquare } from 'lucide-react';
import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-editorial-border w-full py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-20 items-start">
          <div>
            <div className="text-2xl font-serif italic tracking-tighter text-black mb-8 lowercase">stone.</div>
            <p className="font-sans text-stone-400 max-w-xs mb-10 leading-relaxed font-light text-sm">
              Defining the intersection of geology and architecture since 1984. Curated excellence in every slab.
            </p>
            <div className="flex gap-10">
              <FooterIcon icon={<Globe size={16} strokeWidth={1.5} />} />
              <FooterIcon icon={<Share2 size={16} strokeWidth={1.5} />} />
              <FooterIcon icon={<Mail size={16} strokeWidth={1.5} />} href="mailto:concierge@archivalstone.com" />
              <FooterIcon icon={<MessageSquare size={16} strokeWidth={1.5} />} />
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <FooterColumn title="Inventory" links={["Marble", "Granite", "Quartzite"]} />
            <FooterColumn title="Company" links={["Sustainability", "Technical", "Careers"]} />
            <FooterColumn title="Support" links={["Privacy", "Contact", "Showrooms"]} />
          </div>
        </div>
        
        <div className="pt-10 border-t border-editorial-border flex flex-col sm:flex-row justify-between items-center gap-8">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-black/30 text-center font-bold">
            &copy; 2024 Nuance Publishing Group x Archival Stone
          </span>
          <div className="flex gap-12 items-center">
            <div className="flex gap-8 font-sans text-[10px] tracking-[0.4em] uppercase text-black/30 font-bold">
              <span className="hover:text-black cursor-pointer transition-colors">LDN</span>
              <span className="hover:text-black cursor-pointer transition-colors">MIL</span>
              <span className="hover:text-black cursor-pointer transition-colors">NYC</span>
            </div>
            <div className="h-10 w-[1px] bg-black/5 hidden md:block"></div>
            <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-black/30">
              Page 14 / 82
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="flex flex-col gap-6">
      <span className="font-sans font-bold text-black/40 text-[9px] tracking-[0.3em] uppercase mb-2">{title}</span>
      {links.map((link) => (
        <button 
          key={link} 
          onClick={() => alert(`${link} details coming soon.`)}
          className="font-sans text-editorial-text hover:opacity-50 transition-all text-[11px] tracking-widest uppercase font-bold text-left cursor-pointer"
        >
          {link}
        </button>
      ))}
    </div>
  );
}

function FooterIcon({ icon, href }: { icon: React.ReactNode; href?: string }) {
  const content = (
    <div 
      onClick={() => !href && alert('Social link coming soon.')}
      className="text-stone-400 hover:text-black cursor-pointer transition-all duration-300 transform hover:scale-110"
    >
      {icon}
    </div>
  );
  if (href) return <a href={href}>{content}</a>;
  return content;
}
