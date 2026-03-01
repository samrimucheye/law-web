import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { PHONE, EMAIL, ADDRESS, HOURS } from '@/src/constants/site';
import SEO from '@/src/components/SEO';
import { cn } from '@/src/utils/cn';

export default function Contact() {
  const { t, dir } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  const contactInfo = [
    { icon: Phone, label: t('contact.info.phone'), value: PHONE, href: `tel:${PHONE}` },
    { icon: Mail, label: t('contact.info.email'), value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: MapPin, label: t('contact.info.address'), value: ADDRESS, href: '#' },
    { icon: Clock, label: t('contact.info.hours'), value: HOURS, href: null },
  ];

  return (
    <div className="pt-20">
      <SEO 
        title={`${t('nav.contact')} | ${t('site.name')}`}
        description={t('contact.subtitle')}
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
            {t('nav.contact')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium"
          >
            {t('contact.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-background transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: dir === 'rtl' ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black tracking-tighter mb-10">
                {t('contact.title')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {contactInfo.map((info, idx) => (
                  <div key={idx} className="p-8 bg-muted rounded-[2rem] border border-border group hover:border-legal-gold transition-all duration-500">
                    <div className="w-14 h-14 bg-white dark:bg-background rounded-2xl flex items-center justify-center text-legal-gold mb-6 shadow-lg group-hover:scale-110 transition-transform">
                      <info.icon size={28} />
                    </div>
                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-2">{info.label}</div>
                    {info.href ? (
                      <a href={info.href} className="text-xl font-black text-foreground hover:text-legal-gold transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-xl font-black text-foreground">{info.value}</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="mt-12 aspect-video rounded-[2.5rem] overflow-hidden border border-border bg-muted flex items-center justify-center group shadow-xl">
                <div className="text-center p-10">
                  <MapPin size={48} className="mx-auto text-legal-gold mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-xl font-black mb-2">{ADDRESS}</p>
                  <p className="text-muted-foreground font-medium">{t('contact.mapPlaceholder')}</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: dir === 'rtl' ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card p-10 md:p-16 rounded-[3rem] border border-border shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-legal-gold" />
              
              <h3 className="text-3xl font-black tracking-tighter mb-10">
                {t('contact.form.title')}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">
                      {t('contact.form.name')}
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder={t('contact.form.name')}
                      className="w-full px-6 py-4 bg-muted border border-border rounded-2xl focus:ring-2 focus:ring-legal-gold focus:border-transparent outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">
                      {t('contact.form.phone')}
                    </label>
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder={t('contact.form.phone')}
                      className="w-full px-6 py-4 bg-muted border border-border rounded-2xl focus:ring-2 focus:ring-legal-gold focus:border-transparent outline-none transition-all font-medium"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">
                    {t('contact.form.email')}
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder={t('contact.form.email')}
                    className="w-full px-6 py-4 bg-muted border border-border rounded-2xl focus:ring-2 focus:ring-legal-gold focus:border-transparent outline-none transition-all font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder={t('contact.form.message')}
                    className="w-full px-6 py-4 bg-muted border border-border rounded-2xl focus:ring-2 focus:ring-legal-gold focus:border-transparent outline-none transition-all font-medium resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={cn(
                    "w-full flex items-center justify-center gap-3 py-5 rounded-2xl font-black text-lg transition-all shadow-xl",
                    status === 'loading' ? "bg-gray-400 cursor-not-allowed" : "bg-legal-blue dark:bg-legal-gold text-white dark:text-legal-blue hover:scale-[1.02]"
                  )}
                >
                  {status === 'loading' ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={20} />
                      <span>{t('contact.form.submit')}</span>
                    </>
                  )}
                </button>

                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-6 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-900/50"
                  >
                    <CheckCircle2 size={24} />
                    <span className="font-bold">{t('contact.form.success')}</span>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-6 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded-2xl border border-rose-100 dark:border-rose-900/50"
                  >
                    <AlertCircle size={24} />
                    <span className="font-bold">{t('contact.form.error')}</span>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
