import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Globe, Moon, Sun, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/utils/cn';
import { PHONE } from '@/src/constants/site';
import { useLanguage, Language } from '@/src/context/LanguageContext';
import { useTheme } from '@/src/context/ThemeContext';
import Flag from 'react-world-flags';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t, dir } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const NAV_LINKS = [
    { name: t('nav.home'), href: '/', key: 'home' },
    { name: t('nav.about'), href: '/about', key: 'about' },
    { name: t('nav.services'), href: '/services', key: 'services' },
    { name: t('nav.faq'), href: '/faq', key: 'faq' },
    { name: t('nav.contact'), href: '/contact', key: 'contact' },
  ];

  const languages = [
    { code: 'he', name: 'עברית', flag: 'IL' },
    { code: 'en', name: 'English', flag: 'US' },
    { code: 'am', name: 'አማርኛ', flag: 'ET' },
  ];

  const currentLang = languages.find(l => l.code === language);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setShowLangMenu(false);
  }, [location]);

  const toggleLanguage = (lang: Language) => {
    setLanguage(lang);
    setShowLangMenu(false);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled 
          ? 'glass-effect py-2 shadow-lg' 
          : 'bg-transparent py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <Link to="/" className="flex flex-col">
              <span className={cn(
                "font-black text-xl sm:text-2xl tracking-tighter transition-colors duration-300",
                isScrolled ? "text-legal-blue dark:text-white" : "text-white"
              )}>
                {t('site.name')}
              </span>
              <span className={cn(
                "text-[10px] sm:text-xs uppercase tracking-[0.2em] font-bold transition-colors duration-300",
                isScrolled ? "text-legal-gold" : "text-legal-gold/90"
              )}>
                {t('site.tagline')}
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className={cn("hidden lg:flex items-center space-x-8", dir === 'rtl' ? 'space-x-reverse' : '')}>
            <div className="flex items-center space-x-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    'text-sm font-bold uppercase tracking-wider transition-all hover:text-legal-gold relative group',
                    location.pathname === link.href
                      ? 'text-legal-gold'
                      : isScrolled
                      ? 'text-legal-blue dark:text-gray-300'
                      : 'text-white'
                  )}
                >
                  {link.name}
                  <span className={cn(
                    "absolute -bottom-1 left-0 w-0 h-0.5 bg-legal-gold transition-all duration-300 group-hover:w-full",
                    location.pathname === link.href ? "w-full" : "w-0"
                  )} />
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={cn(
                  "p-2 rounded-full transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800",
                  isScrolled ? "text-legal-blue dark:text-white" : "text-white"
                )}
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>

              {/* Language Switcher */}
              <div className="relative">
                <button
                  onClick={() => setShowLangMenu(!showLangMenu)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800',
                    isScrolled ? 'text-legal-blue dark:text-white' : 'text-white'
                  )}
                >
                  <Flag code={currentLang?.flag} className="w-5 h-3.5 object-cover rounded-sm" />
                  <span className="uppercase">{language}</span>
                  <ChevronDown size={14} className={cn("transition-transform duration-300", showLangMenu && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {showLangMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full mt-2 right-0 glass-effect shadow-2xl rounded-2xl overflow-hidden py-2 min-w-[160px] z-50"
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => toggleLanguage(lang.code as Language)}
                          className={cn(
                            "w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold transition-colors hover:bg-legal-gold/10",
                            language === lang.code ? "text-legal-gold" : "text-gray-700 dark:text-gray-300"
                          )}
                        >
                          <Flag code={lang.flag} className="w-5 h-3.5 object-cover rounded-sm" />
                          <span>{lang.name}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href={`tel:${PHONE}`}
                className={cn(
                  'flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-black transition-all duration-300 shadow-lg',
                  isScrolled
                    ? 'bg-legal-blue text-white hover:bg-legal-gold'
                    : 'bg-white text-legal-blue hover:bg-legal-gold hover:text-white'
                )}
              >
                <Phone size={16} />
                <span dir="ltr">{PHONE}</span>
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={cn(
                "p-2 rounded-full transition-all duration-300",
                isScrolled ? "text-legal-blue dark:text-white" : "text-white"
              )}
            >
              {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                'p-2 rounded-xl transition-colors',
                isScrolled ? 'text-legal-blue dark:text-white' : 'text-white'
              )}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-gray-900 shadow-2xl border-t dark:border-gray-800 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    'block px-4 py-3 text-lg font-black rounded-2xl transition-all',
                    location.pathname === link.href
                      ? 'bg-legal-gold/10 text-legal-gold'
                      : 'text-legal-blue dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="pt-4 border-t dark:border-gray-800">
                <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
                  {t('nav.language')}
                </p>
                <div className="grid grid-cols-3 gap-2 px-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => toggleLanguage(lang.code as Language)}
                      className={cn(
                        "flex flex-col items-center gap-2 p-3 rounded-2xl transition-all",
                        language === lang.code 
                          ? "bg-legal-gold text-white" 
                          : "bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                      )}
                    >
                      <Flag code={lang.flag} className="w-8 h-5 object-cover rounded-sm" />
                      <span className="text-[10px] font-bold">{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center justify-center gap-3 w-full bg-legal-blue dark:bg-legal-gold text-white dark:text-legal-blue py-4 rounded-2xl font-black text-lg shadow-xl"
                >
                  <Phone size={20} />
                  <span dir="ltr">{PHONE}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
