export const SITE_NAME = "משרד עורכי דין מסלה אייצ'לותם";
export const PHONE = "+972 50-915-0059";
export const WHATSAPP = "+972 50-915-0059";
export const EMAIL = "office@mesala-law.co.il";
export const ADDRESS = "שד ירושלים 18 Ashdod, Israel";
export const HOURS = "א'-ה' 09:00-18:00";

export const NAV_LINKS = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "faq", path: "/faq" },
  { key: "contact", path: "/contact" },
];

export const SERVICES = [
  {
    id: "insolvency",
    slug: "חדלות-פירעון",
    title: {
      he: "חדלות פירעון",
      en: "Insolvency",
      am: "ኪሳራ",
    },
    shortDesc: {
      he: "ליווי מקצועי בהליכי חדלות פירעון ושיקום כלכלי ליציאה לדרך חדשה.",
      en: "Professional guidance in insolvency proceedings and economic rehabilitation.",
      am: "በኪሳራ ሂደት እና በኢኮኖሚ ተሃድሶ ውስጥ ሙያዊ መመሪያ።",
    },
    fullDesc: {
      he: "הליך חדלות פירעון (לשעבר פשיטת רגל) נועד לאפשר לחייבים שאינם יכולים לשלם את חובותיהם לקבל הפטר ולצאת לדרך כלכלית חדשה.",
      en: "Insolvency proceedings (formerly bankruptcy) are designed to allow debtors who cannot pay their debts to receive a discharge and start a new economic path.",
      am: "የኪሳራ ሂደት (ቀደም ሲል ኪሳራ) ዕዳቸውን መክፈል ለማይችሉ ባለዕዳዎች ይቅርታ እንዲያገኙ እና አዲስ ኢኮኖሚያዊ መንገድ እንዲጀምሩ ለማስቻል የተነደፈ ነው።",
    },
    benefits: {
      he: [
        "מחיקת חובות",
        "עיכוב הליכים מיידי",
        "שיקום כלכלי",
        "ליווי אישי צמוד",
      ],
      en: [
        "Debt erasure",
        "Immediate stay of proceedings",
        "Economic rehabilitation",
        "Close personal guidance",
      ],
      am: ["የዕዳ ስረዛ", "አፋጣኝ የሂደት ማቆም", "የኢኮኖሚ ተሃድሶ", "የቅርብ የግል መመሪያ"],
    },
    process: {
      he: [
        "פגישת ייעוץ ואבחון",
        "הגשת בקשה לצו פתיחת הליכים",
        "תקופת הביניים והתנהלות מול הנאמן",
        "קבלת תוכנית פירעון והפטר",
      ],
      en: [
        "Consultation and diagnosis",
        "Filing a request for an opening order",
        "Interim period and conduct with the trustee",
        "Receiving a repayment plan and discharge",
      ],
      am: [
        "ምክር እና ምርመራ",
        "የመክፈቻ ትዕዛዝ ጥያቄ ማቅረብ",
        "የሽግግር ወቅት እና ከባለአደራው ጋር ያለው ግንኙነት",
        "የክፍያ ዕቅድ እና ይቅርታ መቀበል",
      ],
    },
  },
  {
    id: "execution",
    slug: "הוצאה-לפועל",
    title: {
      he: "הוצאה לפועל",
      en: "Execution",
      am: "አፈፃፀም",
    },
    shortDesc: {
      he: "ייצוג חייבים וזוכים בלשכות ההוצאה לפועל, ביטול עיקולים והגבלות.",
      en: "Representation of debtors and winners in execution offices, cancellation of foreclosures.",
      am: "በባለዕዳዎች እና በአሸናፊዎች አፈፃፀም ቢሮዎች ውስጥ ውክልና ፣ የእገዳዎች ስረዛ።",
    },
    fullDesc: {
      he: "התמודדות מול מערכת ההוצאה לפועל דורשת מומחיות ומהירות תגובה. אנו מתמחים בביטול עיקולי משכורת והסרת הגבלות.",
      en: "Dealing with the execution system requires expertise and speed of response. We specialize in canceling salary foreclosures and removing restrictions.",
      am: "ከአፈፃፀም ስርዓቱ ጋር መገናኘት እውቀትን እና ፈጣን ምላሽን ይጠይቃል። የደመወዝ እገዳዎችን በመሰረዝ እና ገደቦችን በማንሳት ላይ ልዩ ባለሙያ ነን።",
    },
    benefits: {
      he: ["ביטול עיקולים", "הסרת הגבלות", "איחוד תיקים", "הגנה על נכסים"],
      en: [
        "Cancellation of foreclosures",
        "Removal of restrictions",
        "Consolidation of cases",
        "Asset protection",
      ],
      am: ["የእገዳዎች ስረዛ", "ገደቦችን ማንሳት", "የጉዳዮች ውህደት", "የንብረት ጥበቃ"],
    },
    process: {
      he: [
        "בחינת מצב התיקים",
        "הגשת בקשות דחופות לעיכוב הליכים",
        "ניהול משא ומתן מול זוכים",
        "סגירת תיקים",
      ],
      en: [
        "Examination of case status",
        "Filing urgent requests for stay of proceedings",
        "Negotiating with winners",
        "Closing cases",
      ],
      am: [
        "የጉዳይ ሁኔታ ምርመራ",
        "አፋጣኝ የሂደት ማቆም ጥያቄዎችን ማቅረብ",
        "ከአሸናፊዎች ጋር መደራደር",
        "ጉዳዮችን መዝጋት",
      ],
    },
  },
  {
    id: "debt-settlement",
    slug: "הסדרי-חובות",
    title: {
      he: "הסדרי חובות",
      en: "Debt Settlements",
      am: "የዕዳ ስምምነቶች",
    },
    shortDesc: {
      he: "ניהול משא ומתן מול בנקים ונושים להפחתת חובות ללא הליכים משפטיים.",
      en: "Negotiating with banks and creditors to reduce debts without legal proceedings.",
      am: "ያለ ሕጋዊ ሂደት ዕዳዎችን ለመቀነስ ከባንኮች እና አበዳሪዎች ጋር መደራደር።",
    },
    fullDesc: {
      he: "לא תמיד חייבים להגיע לבית המשפט. הסדר חוב מחוץ לכותלי בית המשפט יכול לחסוך זמן, כסף ועוגמת נפש.",
      en: "You do not always have to go to court. A debt settlement outside the court can save time, money and heartache.",
      am: "ሁልጊዜ ወደ ፍርድ ቤት መሄድ አያስፈልግዎትም። ከፍርድ ቤት ውጭ የዕዳ ስምምነት ጊዜን፣ ገንዘብን እና ጭንቀትን ይቆጥባል።",
    },
    benefits: {
      he: [
        "חיסכון בזמן",
        "הפחתת ריביות וקנסות",
        "שמירה על פרטיות",
        "סגירת חובות סופית",
      ],
      en: [
        "Time saving",
        "Reduction of interest and fines",
        "Privacy protection",
        "Final debt closure",
      ],
      am: ["ጊዜ መቆጠብ", "የወለድ እና የቅጣት ቅነሳ", "የግላዊነት ጥበቃ", "የመጨረሻ የዕዳ መዝጊያ"],
    },
    process: {
      he: [
        "מיפוי כלל החובות",
        'בניית אסטרטגיית מו"מ',
        "פנייה לנושים והצגת הצעה",
        "חתימה על הסדר וסגירת חובות",
      ],
      en: [
        "Mapping all debts",
        "Building a negotiation strategy",
        "Approaching creditors and presenting an offer",
        "Signing an agreement and closing debts",
      ],
      am: [
        "ሁሉንም ዕዳዎች መለየት",
        "የድርድር ስትራቴጂ መገንባት",
        "አበዳሪዎችን ማነጋገር እና አቅርቦት ማቅረብ",
        "ስምምነት መፈረም እና ዕዳዎችን መዝጋት",
      ],
    },
  },
  {
    id: "real-estate",
    slug: "מקרקעין",
    title: {
      he: "מקרקעין",
      en: "Real Estate",
      am: "ሪል እስቴት",
    },
    shortDesc: {
      he: "ליווי בעסקאות מכר וקנייה, רישום בטאבו וייצוג מול קבלנים.",
      en: "Guidance in sale and purchase transactions, Tabu registration and representation.",
      am: "በሽያጭ እና ግዢ ግብይቶች ውስጥ መመሪያ ፣ የምዝገባ እና ውክልና።",
    },
    fullDesc: {
      he: "עסקת מקרקעין היא לרוב העסקה המשמעותית ביותר בחייו של אדם. אנו מעניקים ליווי משפטי מקיף להגנה על זכויותיכם.",
      en: "A real estate transaction is often the most significant transaction in a person's life. We provide comprehensive legal guidance to protect your rights.",
      am: "የሪል እስቴት ግብይት ብዙውን ጊዜ በአንድ ሰው ሕይወት ውስጥ በጣም አስፈላጊው ግብይት ነው። መብቶችዎን ለመጠበቅ አጠቃላይ የሕግ መመሪያ እንሰጣለን።",
    },
    benefits: {
      he: [
        "בדיקת נאותות",
        "עריכת חוזים",
        "רישום זכויות",
        "ייצוג מול רשויות המס",
      ],
      en: [
        "Due diligence",
        "Contract drafting",
        "Rights registration",
        "Representation before tax authorities",
      ],
      am: ["ተገቢ ጥንቃቄ", "ውል ማርቀቅ", "የመብቶች ምዝገባ", "በግብር ባለሥልጣናት ፊት ውክልና"],
    },
    process: {
      he: [
        "בדיקות מקדמיות",
        'ניהול מו"מ על תנאי החוזה',
        "חתימה ודיווח לרשויות",
        "השלמת הרישום",
      ],
      en: [
        "Preliminary checks",
        "Negotiating contract terms",
        "Signing and reporting to authorities",
        "Completion of registration",
      ],
      am: [
        "ቅድመ ምርመራዎች",
        "በውል ውሎች ላይ መደራደር",
        "መፈረም እና ለባለስልጣናት ሪፖርት ማድረግ",
        "የምዝገባ ማጠናቀቅ",
      ],
    },
  },
  {
    id: "inheritance",
    slug: "ירושה-וצוואות",
    title: {
      he: "ירושה וצוואות",
      en: "Inheritance & Wills",
      am: "ውርስ እና ኑዛዜ",
    },
    shortDesc: {
      he: "עריכת צוואות, הגשת בקשות לצו ירושה וניהול עיזבונות.",
      en: "Drafting wills, filing requests for inheritance orders and estate management.",
      am: "ኑዛዜዎችን ማርቀቅ ፣ ለውርስ ትዕዛዞች ጥያቄዎችን ማቅረብ እና የንብረት አስተዳደር።",
    },
    fullDesc: {
      he: "תכנון נכון של העברת הרכוש לדור הבא מונע סכסוכים משפחתיים. אנו מסייעים בעריכת צוואות מקצועיות וניהול הליכי ירושה.",
      en: "Proper planning of property transfer to the next generation prevents family disputes. We assist in drafting professional wills and managing inheritance proceedings.",
      am: "ንብረትን ለሚቀጥለው ትውልድ ለማስተላለፍ ትክክለኛ እቅድ ማውጣት የቤተሰብ አለመግባባቶችን ይከላከላል። ፕሮፌሽናል ኑዛዜዎችን በማርቀቅ እና የውርስ ሂደቶችን በማስተዳደር እንረዳለን።",
    },
    benefits: {
      he: [
        "מניעת סכסוכים",
        "תכנון מס",
        "ניהול עיזבון מקצועי",
        "רגישות משפחתית",
      ],
      en: [
        "Conflict prevention",
        "Tax planning",
        "Professional estate management",
        "Family sensitivity",
      ],
      am: [
        "ግጭትን መከላከል",
        "የግብር እቅድ ማውጣት",
        "ፕሮፌሽናል የንብረት አስተዳደር",
        "የቤተሰብ ስሜታዊነት",
      ],
    },
    process: {
      he: [
        "פגישת תכנון",
        "עריכת המסמכים המשפטיים",
        "הגשת בקשות לרשם הירושות",
        "חלוקת העיזבון",
      ],
      en: [
        "Planning meeting",
        "Drafting legal documents",
        "Filing requests with the Inheritance Registrar",
        "Distribution of the estate",
      ],
      am: [
        "የእቅድ ስብሰባ",
        "ሕጋዊ ሰነዶችን ማርቀቅ",
        "ከውርስ መዝጋቢ ጋር ጥያቄዎችን ማቅረብ",
        "የንብረት ክፍፍል",
      ],
    },
  },
];
