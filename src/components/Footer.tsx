import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';
import { SITE_NAME, PHONE, EMAIL, ADDRESS, NAV_LINKS, SERVICES } from '@/src/constants/site';
import { useLanguage } from '@/src/context/LanguageContext';

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-legal-blue dark:bg-black text-white pt-24 pb-12 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <Link to="/" className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter">{SITE_NAME}</span>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-legal-gold">
                {t('site.tagline')}
              </span>
            </Link>
            <p className="text-white/60 font-medium leading-relaxed">
              {t('about.mission.desc')}
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Linkedin, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-legal-gold transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-black tracking-tight mb-8 border-b border-white/10 pb-4">
              {t('footer.nav')}
            </h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-legal-gold transition-colors font-bold text-sm uppercase tracking-widest"
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-black tracking-tight mb-8 border-b border-white/10 pb-4">
              {t('footer.services')}
            </h4>
            <ul className="space-y-4">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-white/60 hover:text-legal-gold transition-colors font-bold text-sm"
                  >
                    {service.title[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-black tracking-tight mb-8 border-b border-white/10 pb-4">
              {t('footer.contact')}
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-legal-gold group-hover:bg-legal-gold group-hover:text-white transition-all">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">{t('contact.info.phone')}</div>
                  <a href={`tel:${PHONE}`} className="font-black hover:text-legal-gold transition-colors" dir="ltr">{PHONE}</a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-legal-gold group-hover:bg-legal-gold group-hover:text-white transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">{t('contact.info.email')}</div>
                  <a href={`mailto:${EMAIL}`} className="font-black hover:text-legal-gold transition-colors">{EMAIL}</a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-legal-gold group-hover:bg-legal-gold group-hover:text-white transition-all">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">{t('contact.info.address')}</div>
                  <span className="font-black">{ADDRESS}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/40 text-sm font-bold">
            © {new Date().getFullYear()} {SITE_NAME}. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-8 text-white/40 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-legal-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-legal-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
