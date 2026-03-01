import { motion } from 'motion/react';
import { Scale, Gavel, FileText, Building2, Users, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/context/LanguageContext';
import { SERVICES } from '@/src/constants/site';
import SEO from '@/src/components/SEO';

export default function Services() {
  const { t, language, dir } = useLanguage();

  return (
    <div className="pt-20">
      <SEO 
        title={`${t('nav.services')} | ${t('site.name')}`}
        description={t('services.subtitle')}
      />

      {/* Hero Section */}
      <section className="relative py-24 legal-gradient overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6"
          >
            {t('nav.services')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium"
          >
            {t('services.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
    </div>
  );
}
