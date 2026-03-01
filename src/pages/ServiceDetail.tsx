import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Phone, MessageSquare, Scale, Gavel, FileText, Building2, Users } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { SERVICES, PHONE } from '@/src/constants/site';
import SEO from '@/src/components/SEO';
import { cn } from '@/src/utils/cn';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t, language, dir } = useLanguage();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = {
    insolvency: Scale,
    execution: Gavel,
    debts: FileText,
    'real-estate': Building2,
    inheritance: Users,
  }[service.id] || Scale;

  return (
    <div className="pt-20">
      <SEO 
        title={`${service.title[language]} | ${t('site.name')}`}
        description={service.fullDesc[language]}
      />

      {/* Hero Section */}
      <section className="relative py-24 legal-gradient overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-10 transition-colors font-bold uppercase tracking-widest text-xs"
          >
            {dir === 'rtl' ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
            {t('nav.services')}
          </Link>
          <div className="flex flex-col md:flex-row items-center gap-10 text-center md:text-right">
            <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-legal-gold shadow-2xl">
              <Icon size={48} />
            </div>
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4"
              >
                {service.title[language]}
              </motion.h1>
              <p className="text-xl md:text-2xl text-white/80 max-w-3xl font-medium">
                {service.fullDesc[language]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-black tracking-tighter mb-10 flex items-center gap-4">
                  <div className="w-2 h-10 bg-legal-gold rounded-full" />
                  {t('service.whyChooseUs')}
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {service.benefits[language].map((benefit, idx) => (
                    <div key={idx} className="p-8 bg-muted rounded-[2rem] border border-border flex gap-6 group hover:border-legal-gold transition-all duration-500">
                      <div className="flex-shrink-0 w-12 h-12 bg-white dark:bg-background rounded-2xl flex items-center justify-center text-legal-gold shadow-lg group-hover:scale-110 transition-transform">
                        <CheckCircle2 size={24} />
                      </div>
                      <p className="text-lg font-bold text-foreground leading-snug">{benefit}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Process */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-black tracking-tighter mb-10 flex items-center gap-4">
                  <div className="w-2 h-10 bg-legal-gold rounded-full" />
                  {t('service.processTitle')}
                </h2>
                <div className="space-y-6">
                  {service.process[language].map((step, idx) => (
                    <div key={idx} className="relative flex gap-8 group">
                      <div className="flex-shrink-0 w-14 h-14 bg-legal-blue dark:bg-legal-gold text-white dark:text-legal-blue rounded-2xl flex items-center justify-center text-2xl font-black shadow-xl z-10">
                        {idx + 1}
                      </div>
                      {idx !== service.process[language].length - 1 && (
                        <div className="absolute top-14 left-7 w-0.5 h-full bg-border -z-0" />
                      )}
                      <div className="flex-grow p-8 bg-muted rounded-[2rem] border border-border group-hover:border-legal-gold transition-all duration-500">
                        <p className="text-xl font-black text-foreground">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-card p-10 rounded-[3rem] border border-border shadow-2xl sticky top-32"
              >
                <h3 className="text-2xl font-black tracking-tighter mb-6">
                  {t('contact.form.title')}
                </h3>
                <p className="text-muted-foreground font-medium mb-10">
                  {t('service.sidebarDesc')}
                </p>
                <div className="space-y-4">
                  <a
                    href={`tel:${PHONE}`}
                    className="flex items-center justify-center gap-3 w-full bg-legal-blue dark:bg-legal-gold text-white dark:text-legal-blue py-5 rounded-2xl font-black text-lg shadow-xl hover:scale-[1.02] transition-all"
                  >
                    <Phone size={20} />
                    <span>{PHONE}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="flex items-center justify-center gap-3 w-full bg-muted text-foreground py-5 rounded-2xl font-black text-lg border border-border hover:bg-legal-gold hover:text-white hover:border-legal-gold transition-all"
                  >
                    <MessageSquare size={20} />
                    <span>{t('hero.cta.consult')}</span>
                  </Link>
                </div>
                
                <div className="mt-10 pt-10 border-t border-border">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-legal-gold">
                      <Scale size={24} />
                    </div>
                    <div>
                      <div className="text-sm font-black text-foreground">{t('service.fullGuidance')}</div>
                      <div className="text-xs font-bold uppercase tracking-widest">{t('about.benefits.2')}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
