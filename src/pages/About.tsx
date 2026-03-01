import { motion } from 'motion/react';
import { Shield, Scale, Users, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import SEO from '@/src/components/SEO';

export default function About() {
  const { t, dir } = useLanguage();

  const stats = [
    { value: '15+', label: t('about.stats.experience') },
    { value: '1000+', label: t('about.stats.clients') },
    { value: '98%', label: t('about.stats.success') },
  ];

  const values = [
    {
      icon: Shield,
      title: t('about.values.trust.title'),
      desc: t('about.values.trust.desc'),
    },
    {
      icon: Scale,
      title: t('about.values.professionalism.title'),
      desc: t('about.values.professionalism.desc'),
    },
    {
      icon: Users,
      title: t('about.values.personal.title'),
      desc: t('about.values.personal.desc'),
    },
  ];

  return (
    <div className="pt-20">
      <SEO 
        title={`${t('nav.about')} | ${t('site.name')}`}
        description={t('about.mission.desc')}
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
            {t('nav.about')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium"
          >
            {t('about.mission.desc')}
          </motion.p>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img
                  src="https://scontent.ftlv6-1.fna.fbcdn.net/v/t39.30808-6/482085240_1882540878818860_7440731172630046148_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=53a332&_nc_ohc=f7eYBm2Yid0Q7kNvwEprIv4&_nc_oc=Adl-2vf7zCsNPROQBVQsuhWV1GE6cimjL-oHq2tfkIBjjrkt8_m7Vc9MiPNSkDEmkl4&_nc_zt=23&_nc_ht=scontent.ftlv6-1.fna&_nc_gid=SGDisCHd9K-PvKPSkX_Q-w&_nc_ss=8&oh=00_AftEaUmd-6J7mWtTgFmCcCFO1XPGpArJ0aEdN6_HQ-oH5A&oe=69AA0E58"
                  alt="Attorney Profile"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-legal-gold p-10 rounded-[2rem] shadow-2xl hidden md:block">
                <div className="text-white font-black text-2xl mb-2">{t('about.founder.name')}</div>
                <div className="text-white/80 font-bold uppercase tracking-widest text-sm">{t('about.founder.title')}</div>
              </div>
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, x: dir === 'rtl' ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8">
                  {t('about.mission.title')}
                </h2>
                <p className="text-xl text-muted-foreground font-medium leading-relaxed mb-10">
                  {t('about.mission.text')}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
                  {stats.map((stat, idx) => (
                    <div key={idx} className="p-6 bg-muted rounded-3xl border border-border">
                      <div className="text-3xl font-black text-legal-gold mb-1">{stat.value}</div>
                      <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  {[t('about.benefits.1'), t('about.benefits.2'), t('about.benefits.3')].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-legal-gold/10 rounded-full flex items-center justify-center text-legal-gold">
                        <CheckCircle2 size={16} />
                      </div>
                      <span className="font-bold text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-muted dark:bg-background transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
              {t('about.values.title')}
            </h2>
            <p className="text-xl text-muted-foreground font-medium">
              {t('about.values.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card p-10 rounded-[2.5rem] border border-border shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-16 h-16 bg-legal-gold/10 rounded-2xl flex items-center justify-center text-legal-gold mb-8">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tight">{value.title}</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
