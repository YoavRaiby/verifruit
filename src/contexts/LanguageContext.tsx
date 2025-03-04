
import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'he';

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const translations = {
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.scan': 'Scan',
    'nav.guides': 'Produce Guides',
    'nav.about': 'About Us',
    'nav.signin': 'Sign In',
    'nav.signup': 'Get Started',
    'nav.profile': 'Profile',
    'nav.logout': 'Log out',
    
    // Footer
    'footer.product': 'Product',
    'footer.scanNow': 'Scan Now',
    'footer.fruitGuides': 'Fruit Guides',
    'footer.features': 'Features',
    'footer.company': 'Company',
    'footer.about': 'About',
    'footer.careers': 'Careers',
    'footer.contact': 'Contact',
    'footer.legal': 'Legal',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.cookies': 'Cookies',
    'footer.rights': 'All rights reserved.',
    
    // About page
    'about.hero.subtitle': 'About VeriFruit',
    'about.hero.title': 'We\'re Making Produce Quality Transparent',
    'about.hero.description': 'VeriFruit is on a mission to reduce food waste and help people make better decisions about the produce they buy and consume.',
    'about.story.title': 'Our Story',
    'about.story.p1': 'VeriFruit began when our founder, frustrated by constantly purchasing unripe or overripe produce, wondered: "Why isn\'t there a better way to know if this fruit is ready to eat?"',
    'about.story.p2': 'After learning that nearly 30% of fruits and vegetables are wasted due to improper ripeness assessment, we set out to create a solution that combines advanced AI technology with practical knowledge about produce.',
    'about.story.p3': 'Today, VeriFruit helps thousands of people reduce food waste, save money, and enjoy their produce at the perfect moment of ripeness.',
    'about.mission.title': 'Our Mission',
    'about.mission.description': 'We believe in a world where people can confidently select, store, and consume produce at its peak freshness, reducing waste and enhancing nutrition.',
    'about.mission.reduce': 'Reduce Food Waste',
    'about.mission.reduce.desc': 'Help consumers and businesses reduce the amount of food wasted due to improper ripeness assessment.',
    'about.mission.educate': 'Educate Consumers',
    'about.mission.educate.desc': 'Provide accessible knowledge about produce selection, storage, and optimal usage timing.',
    'about.mission.promote': 'Promote Healthy Eating',
    'about.mission.promote.desc': 'Encourage consumption of fresh fruits and vegetables at their nutritional peak.',
    'about.team.title': 'Our Team',
    'about.team.description': 'We\'re a diverse team of technologists, food scientists, and sustainability advocates working together to revolutionize how people interact with produce.',
    'about.values.title': 'Our Values',
    'about.values.innovation': 'Innovation',
    'about.values.innovation.desc': 'We continuously explore new technologies and methodologies to improve our product\'s accuracy and usefulness.',
    'about.values.sustainability': 'Sustainability',
    'about.values.sustainability.desc': 'We\'re committed to environmental responsibility in everything we do, from our office practices to our product development.',
    'about.values.accessibility': 'Accessibility',
    'about.values.accessibility.desc': 'We believe everyone should have access to tools that help them make better food choices and reduce waste.',
    'about.values.quality': 'Quality',
    'about.values.quality.desc': 'We\'re dedicated to providing the most accurate and reliable produce assessments and information.',
    'about.cta.title': 'Join Our Mission',
    'about.cta.description': 'Whether you\'re a consumer, retailer, or technology partner, we\'d love to hear from you.',
    'about.cta.contact': 'Contact Us',
    'about.cta.try': 'Try VeriFruit Now',
  },
  he: {
    // Navbar
    'nav.home': 'ראשי',
    'nav.scan': 'סריקה',
    'nav.guides': 'מדריכי פירות וירקות',
    'nav.about': 'אודות',
    'nav.signin': 'כניסה',
    'nav.signup': 'הרשמה',
    'nav.profile': 'פרופיל',
    'nav.logout': 'התנתק',
    
    // Footer
    'footer.product': 'מוצר',
    'footer.scanNow': 'סרוק עכשיו',
    'footer.fruitGuides': 'מדריכי פירות',
    'footer.features': 'תכונות',
    'footer.company': 'חברה',
    'footer.about': 'אודות',
    'footer.careers': 'קריירה',
    'footer.contact': 'צור קשר',
    'footer.legal': 'משפטי',
    'footer.privacy': 'פרטיות',
    'footer.terms': 'תנאי שימוש',
    'footer.cookies': 'עוגיות',
    'footer.rights': 'כל הזכויות שמורות.',
    
    // About page
    'about.hero.subtitle': 'אודות VeriFruit',
    'about.hero.title': 'אנחנו הופכים את איכות התוצרת לשקופה',
    'about.hero.description': 'VeriFruit נמצאת במשימה להפחית בזבוז מזון ולעזור לאנשים לקבל החלטות טובות יותר לגבי התוצרת שהם קונים וצורכים.',
    'about.story.title': 'הסיפור שלנו',
    'about.story.p1': 'VeriFruit החלה כאשר המייסד שלנו, מתוסכל מרכישה מתמדת של תוצרת שאינה בשלה או בשלה מדי, תהה: "למה אין דרך טובה יותר לדעת אם הפרי הזה מוכן לאכילה?"',
    'about.story.p2': 'לאחר שלמדנו שכמעט 30% מהפירות והירקות מבוזבזים בגלל הערכה לא נכונה של בשלות, יצאנו ליצור פתרון המשלב טכנולוגיית בינה מלאכותית מתקדמת עם ידע פרקטי על תוצרת.',
    'about.story.p3': 'כיום, VeriFruit עוזרת לאלפי אנשים להפחית בזבוז מזון, לחסוך כסף וליהנות מהתוצרת שלהם ברגע הבשלות המושלם.',
    'about.mission.title': 'המשימה שלנו',
    'about.mission.description': 'אנו מאמינים בעולם שבו אנשים יכולים לבחור, לאחסן ולצרוך תוצרת בשיא הטריות שלה בביטחון, להפחית בזבוז ולשפר את התזונה.',
    'about.mission.reduce': 'הפחתת בזבוז מזון',
    'about.mission.reduce.desc': 'לעזור לצרכנים ולעסקים להפחית את כמות המזון המבוזבז בגלל הערכה לא נכונה של בשלות.',
    'about.mission.educate': 'חינוך צרכנים',
    'about.mission.educate.desc': 'לספק ידע נגיש על בחירת תוצרת, אחסון ותזמון אופטימלי לשימוש.',
    'about.mission.promote': 'קידום אכילה בריאה',
    'about.mission.promote.desc': 'לעודד צריכה של פירות וירקות טריים בשיא התזונה שלהם.',
    'about.team.title': 'הצוות שלנו',
    'about.team.description': 'אנחנו צוות מגוון של טכנולוגים, מדעני מזון ותומכי קיימות העובדים יחד כדי לחולל מהפכה באופן שבו אנשים מתקשרים עם תוצרת.',
    'about.values.title': 'הערכים שלנו',
    'about.values.innovation': 'חדשנות',
    'about.values.innovation.desc': 'אנו חוקרים ללא הרף טכנולוגיות ומתודולוגיות חדשות כדי לשפר את הדיוק והשימושיות של המוצר שלנו.',
    'about.values.sustainability': 'קיימות',
    'about.values.sustainability.desc': 'אנו מחויבים לאחריות סביבתית בכל מה שאנו עושים, מפרקטיקות המשרד שלנו ועד פיתוח המוצר.',
    'about.values.accessibility': 'נגישות',
    'about.values.accessibility.desc': 'אנו מאמינים שלכל אחד צריכה להיות גישה לכלים שעוזרים להם לקבל החלטות מזון טובות יותר ולהפחית בזבוז.',
    'about.values.quality': 'איכות',
    'about.values.quality.desc': 'אנו מחויבים לספק את הערכות המידע והתוצרת המדויקות והאמינות ביותר.',
    'about.cta.title': 'הצטרפו למשימה שלנו',
    'about.cta.description': 'בין אם אתם צרכנים, קמעונאים או שותפים טכנולוגיים, נשמח לשמוע מכם.',
    'about.cta.contact': 'צור קשר',
    'about.cta.try': 'נסה את VeriFruit עכשיו',
  }
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    // Try to get the language from localStorage, default to 'en'
    const savedLanguage = localStorage.getItem('language');
    return (savedLanguage === 'en' || savedLanguage === 'he') ? savedLanguage : 'en';
  });

  useEffect(() => {
    // Save language to localStorage when it changes
    localStorage.setItem('language', language);
    
    // Update document direction based on language
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
