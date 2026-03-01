import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Shield, Scale, Gavel, Building2, Users, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/context/LanguageContext';
import { SERVICES, PHONE } from '@/src/constants/site';
import SEO from '@/src/components/SEO';

export default function Home() {
  const { t, dir, language } = useLanguage();

  const stats = [
    { value: '15+', label: t('about.stats.experience') },
    { value: '1000+', label: t('about.stats.clients') },
    { value: '98%', label: t('about.stats.success') },
  ];

  const features = [
    { icon: Shield, title: t('about.values.trust.title'), desc: t('about.values.trust.desc') },
    { icon: Scale, title: t('about.values.professionalism.title'), desc: t('about.values.professionalism.desc') },
    { icon: Users, title: t('about.values.personal.title'), desc: t('about.values.personal.desc') },
  ];

  return (
    <div className="overflow-hidden">
      <SEO 
        title={t('site.name')} 
        description={t('site.tagline')} 
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000"
            alt="Law Office"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-legal-blue/95 via-legal-blue/80 to-transparent dark:from-black/95 dark:via-black/80 dark:to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-legal-gold text-white text-xs font-black uppercase tracking-[0.2em] mb-6 shadow-lg">
                {t('site.tagline')}
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8">
                {t('hero.title')}
              </h1>
              <p className="text-xl md:text-2xl text-white/80 font-medium mb-12 leading-relaxed max-w-2xl">
                {t('hero.subtitle')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="group flex items-center justify-center gap-3 bg-legal-gold text-white px-10 py-5 rounded-2xl font-black text-lg transition-all hover:bg-white hover:text-legal-blue shadow-2xl hover:-translate-y-1"
                >
                  {t('hero.cta.consult')}
                  {dir === 'rtl' ? <ArrowLeft className="group-hover:-translate-x-2 transition-transform" /> : <ArrowRight className="group-hover:translate-x-2 transition-transform" />}
                </Link>
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all hover:bg-white/20 shadow-xl"
                >
                  {t('hero.cta.call')}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-20 grid grid-cols-3 gap-8 border-t border-white/10 pt-10"
            >
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-3xl md:text-4xl font-black text-legal-gold mb-1">{stat.value}</div>
                  <div className="text-xs md:text-sm font-bold text-white/60 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-background transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
                {t('services.title')}
              </h2>
              <p className="text-xl text-muted-foreground font-medium">
                {t('services.subtitle')}
              </p>
            </div>
            <Link
              to="/services"
              className="group flex items-center gap-2 text-legal-gold font-black uppercase tracking-widest text-sm hover:opacity-80 transition-opacity"
            >
              {t('hero.cta.consult')}
              {dir === 'rtl' ? <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> : <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-card dark:bg-muted p-10 rounded-[2.5rem] border border-border hover:border-legal-gold/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
              >
                <div className="mb-8 p-4 bg-legal-blue/5 dark:bg-white/5 rounded-2xl w-fit group-hover:bg-legal-gold group-hover:text-white transition-colors duration-500">
                  {service.id === 'insolvency' && <Scale size={32} />}
                  {service.id === 'execution' && <Gavel size={32} />}
                  {service.id === 'debts' && <FileText size={32} />}
                  {service.id === 'real-estate' && <Building2 size={32} />}
                  {service.id === 'inheritance' && <Users size={32} />}
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tight">
                  {service.title[language]}
                </h3>
                <p className="text-muted-foreground font-medium mb-8 line-clamp-3 leading-relaxed">
                  {service.shortDesc[language]}
                </p>
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-legal-gold font-black uppercase tracking-widest text-xs group-hover:gap-4 transition-all"
                >
                  {t('hero.cta.consult')}
                  {dir === 'rtl' ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-muted dark:bg-background transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=1000"
                  alt="Legal Professional"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 md:bottom-10 md:-right-10 bg-legal-gold p-10 rounded-[2rem] shadow-2xl max-w-xs hidden sm:block">
                <div className="text-white font-black text-lg leading-tight">
                  "{t('home.trust.quote')}"
                </div>
              </div>
            </motion.div>

            <div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-10">
                {t('about.mission.title')}
              </h2>
              <div className="space-y-8">
                {features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="flex-shrink-0 w-14 h-14 bg-white dark:bg-muted rounded-2xl flex items-center justify-center text-legal-gold shadow-lg">
                      <feature.icon size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-black mb-2 tracking-tight">{feature.title}</h4>
                      <p className="text-muted-foreground font-medium leading-relaxed">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="legal-gradient rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-10 right-10 w-64 h-64 bg-legal-gold rounded-full blur-3xl" />
            </div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8">
                {t('contact.title')}
              </h2>
              <p className="text-xl text-white/80 font-medium mb-12 leading-relaxed">
                {t('contact.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link
                  to="/contact"
                  className="bg-white text-legal-blue px-10 py-5 rounded-2xl font-black text-lg transition-all hover:bg-legal-gold hover:text-white shadow-xl hover:-translate-y-1"
                >
                  {t('hero.cta.consult')}
                </Link>
                <a
                  href={`tel:${PHONE}`}
                  className="bg-legal-gold text-white px-10 py-5 rounded-2xl font-black text-lg transition-all hover:bg-white hover:text-legal-blue shadow-xl hover:-translate-y-1"
                >
                  {t('hero.cta.call')}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
