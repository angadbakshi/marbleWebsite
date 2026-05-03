import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function WhatsAppFloater() {
  const [isHovered, setIsHovered] = useState(false);

  const whatsappNumber = "1234567890"; // Replace with your WhatsApp number
  const message = encodeURIComponent("Hi, I'm interested in your archival stone collections. Could you provide more information?");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div className="fixed bottom-8 right-8 z-40">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1fa857] text-white px-6 py-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-3xl"
      >
        <MessageCircle size={24} strokeWidth={2} />
        {isHovered && (
          <span className="text-sm font-bold whitespace-nowrap animate-in fade-in duration-200">
            Chat with us
          </span>
        )}
      </a>
    </div>
  );
}
