import { Globe, Share2, Mail, MessageSquare, Linkedin, Instagram, Link } from 'lucide-react';
import React from 'react';
import { useSiteSettings, SocialLink, FooterColumn as FooterColumnType } from '../context/SiteSettings';

function socialIcon(icon: string) {
  const cls = 'w-4 h-4';
  switch (icon) {
    case 'globe': return <Globe size={16} strokeWidth={1.5} />;
    case 'instagram': return <Instagram size={16} strokeWidth={1.5} />;
    case 'mail': return <Mail size={16} strokeWidth={1.5} />;
    case 'linkedin': return <Linkedin size={16} strokeWidth={1.5} />;
    case 'share': return <Share2 size={16} strokeWidth={1.5} />;
    case 'message': return <MessageSquare size={16} strokeWidth={1.5} />;
    default: return <Link size={16} strokeWidth={1.5} />;
  }
}

export default function Footer() {
  const s = useSiteSettings();

  return (
    <footer className="bg-white border-t border-editorial-border w-full py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-20 items-start">
          <div>
            <div className="text-2xl font-serif italic tracking-tighter text-black mb-8 lowercase">{s.brand.name}</div>
            <p className="font-sans text-stone-400 max-w-xs mb-10 leading-relaxed font-light text-sm">
              {s.footer.tagline}
            </p>
            <div className="flex gap-10">
              {s.footer.socials.map((social) => (
                <FooterIcon key={social.label} icon={socialIcon(social.icon)} href={social.href} />
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            {s.footer.columns.map((col) => (
              <FooterColumnUI key={col.title} col={col} />
            ))}
          </div>
        </div>
        
        <div className="pt-10 border-t border-editorial-border flex flex-col sm:flex-row justify-between items-center gap-8">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-black/30 text-center font-bold">
            {s.footer.copyright}
          </span>
          <div className="flex gap-12 items-center">
            <div className="flex gap-8 font-sans text-[10px] tracking-[0.4em] uppercase text-black/30 font-bold">
              {s.footer.offices.map((office) => (
                <span key={office} className="hover:text-black cursor-pointer transition-colors">{office}</span>
              ))}
            </div>
            <div className="h-10 w-[1px] bg-black/5 hidden md:block"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumnUI({ col }: { col: FooterColumnType }) {
  return (
    <div className="flex flex-col gap-6">
      <span className="font-sans font-bold text-black/40 text-[9px] tracking-[0.3em] uppercase mb-2">{col.title}</span>
      {col.links.map((link) => (
        <a 
          key={link.label} 
          href={link.href}
          className="font-sans text-editorial-text hover:opacity-50 transition-all text-[11px] tracking-widest uppercase font-bold text-left"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

function FooterIcon({ icon, href }: { icon: React.ReactNode; href?: string }) {
  const content = (
    <div className="text-stone-400 hover:text-black cursor-pointer transition-all duration-300 transform hover:scale-110">
      {icon}
    </div>
  );
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>;
  return content;
}
