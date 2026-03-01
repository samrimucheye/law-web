import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/context/LanguageContext';
import SEO from '@/src/components/SEO';
import { cn } from '@/src/utils/cn';

const FAQS = [
  {
    id: 1,
    question: {
      he: 'מהו תהליך חדלות פירעון?',
      en: 'What is the insolvency process?',
      am: 'የኪሳራ ሂደት ምንድን ነው?',
    },
    answer: {
      he: 'תהליך חדלות פירעון הוא הליך משפטי המיועד לאנשים או עסקים שאינם יכולים לשלם את חובותיהם. התהליך מאפשר שיקום כלכלי וקבלת "הפטר" מחובות.',
      en: 'The insolvency process is a legal procedure designed for individuals or businesses that cannot pay their debts. The process allows for economic rehabilitation and receiving a "discharge" from debts.',
      am: 'የኪሳራ ሂደት ዕዳቸውን መክፈል ለማይችሉ ግለሰቦች ወይም ንግዶች የተነደፈ የሕግ ሂደት ነው። ሂደቱ ለኢኮኖሚ መልሶ ማቋቋም እና ከዕዳዎች "ነፃ መውጣትን" ያስችላል።',
    },
  },
  {
    id: 2,
    question: {
      he: 'כמה זמן לוקח תהליך הסדר חוב?',
      en: 'How long does a debt settlement process take?',
      am: 'የዕዳ ማቋቋሚያ ሂደት ምን ያህል ጊዜ ይወስዳል?',
    },
    answer: {
      he: 'משך התהליך משתנה בהתאם למורכבות המקרה, מספר הנושים וגובה החוב. בדרך כלל הסדר חוב יכול לקחת בין מספר חודשים לשנה.',
      en: 'The duration of the process varies depending on the complexity of the case, the number of creditors, and the amount of debt. Usually, a debt settlement can take between a few months to a year.',
      am: 'የሂደቱ ቆይታ እንደ ጉዳዩ ውስብስብነት፣ እንደ አበዳሪዎች ብዛት እና እንደ ዕዳው መጠን ይለያያል። ብዙውን ጊዜ የዕዳ ማቋቋሚያ ከጥቂት ወራት እስከ አንድ ዓመት ሊወስድ ይችላል።',
    },
  },
  {
    id: 3,
    question: {
      he: 'האם ניתן לעצור הליכי הוצאה לפועל באופן מיידי?',
      en: 'Can execution proceedings be stopped immediately?',
      am: 'የአፈፃፀም ሂደቶችን ወዲያውኑ ማቆም ይቻላል?',
    },
    answer: {
      he: 'כן, במקרים רבים ניתן להגיש בקשות לעיכוב הליכים או ביטול עיקולים עם פתיחת הליך משפטי מתאים, מה שמעניק הגנה מיידית לחייב.',
      en: 'Yes, in many cases, applications for stay of proceedings or cancellation of foreclosures can be filed upon opening an appropriate legal proceeding, providing immediate protection to the debtor.',
      am: 'አዎ፣ በብዙ አጋጣሚዎች ተገቢውን የሕግ ሂደት ሲከፍቱ የሂደቱን ማቆሚያ ወይም የንብረት መያዝን ለመሰረዝ ማመልከቻዎችን ማቅረብ ይቻላል፣ ይህም ለዕዳተኛው አፋጣኝ ጥበቃ ይሰጣል።',
    },
  },
];

export default function FAQ() {
  const { t, language, dir } = useLanguage();
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <div className="pt-20">
      <SEO 
        title={`${t('nav.faq')} | ${t('site.name')}`}
        description={t('faq.desc')}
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
            {t('nav.faq')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium"
          >
            {t('faq.heroSubtitle')}
          </motion.p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 bg-background transition-colors duration-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {FAQS.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "group bg-card rounded-[2rem] border border-border transition-all duration-500 overflow-hidden",
                  openId === faq.id ? "border-legal-gold shadow-2xl" : "hover:border-legal-gold/30"
                )}
              >
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full px-8 py-8 flex items-center justify-between gap-6 text-right"
                >
                  <div className="flex items-center gap-6">
                    <div className={cn(
                      "flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-500",
                      openId === faq.id ? "bg-legal-gold text-white" : "bg-muted text-legal-gold"
                    )}>
                      <HelpCircle size={24} />
                    </div>
                    <span className={cn(
                      "text-xl font-black tracking-tight transition-colors duration-500",
                      openId === faq.id ? "text-legal-gold" : "text-foreground"
                    )}>
                      {faq.question[language]}
                    </span>
                  </div>
                  <div className={cn(
                    "flex-shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center transition-all duration-500",
                    openId === faq.id ? "bg-legal-gold border-legal-gold text-white rotate-180" : "text-muted-foreground"
                  )}>
                    {openId === faq.id ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-8 pt-2">
                        <div className="p-8 bg-muted rounded-2xl text-lg text-muted-foreground font-medium leading-relaxed border-l-4 border-legal-gold">
                          {faq.answer[language]}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-20 p-12 bg-muted rounded-[2.5rem] text-center border border-border"
          >
            <h3 className="text-2xl font-black mb-4">{t('faq.stillQuestions')}</h3>
            <p className="text-muted-foreground font-medium mb-8">
              {t('faq.stillQuestionsDesc')}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-legal-blue dark:bg-legal-gold text-white dark:text-legal-blue px-10 py-4 rounded-2xl font-black text-lg transition-all hover:scale-105 shadow-xl"
            >
              {t('contact.title')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
