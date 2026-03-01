import { MessageCircle } from 'lucide-react';
import { WHATSAPP } from '@/src/constants/site';
import { useLanguage } from '@/src/context/LanguageContext';
import { cn } from '@/src/utils/cn';

export default function WhatsAppButton() {
  const { t, dir } = useLanguage();

  return (
    <a
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-8 z-40 bg-[#25D366] text-white p-5 rounded-2xl shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group",
        dir === 'rtl' ? 'left-8' : 'right-8'
      )}
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={32} />
      <span className={cn(
        "absolute bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-4 py-2 rounded-xl text-sm font-black shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none border border-border",
        dir === 'rtl' ? 'right-full mr-4' : 'left-full ml-4'
      )}>
        {t('hero.whatsapp')}
      </span>
      <span className="absolute inset-0 rounded-2xl bg-[#25D366] animate-ping opacity-20 pointer-events-none" />
    </a>
  );
}
