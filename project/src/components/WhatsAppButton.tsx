import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

export default function WhatsAppButton() {
  const href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent('Bonjour Mboa Kitchen, je souhaite réserver une table.')}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Réserver sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Réserver sur WhatsApp</span>
    </a>
  );
}
