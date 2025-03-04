
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-gradient-to-r from-indigo-900 to-purple-800 py-16 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-amber-300 font-semibold text-2xl">VeriFruit</span>
            </Link>
            <p className="mt-4 text-indigo-200 text-sm">
              AI-powered freshness detection for fruits and vegetables.
            </p>
          </div>
          
          <div>
            <h3 className="font-medium text-base mb-4 text-amber-200">{t('footer.product')}</h3>
            <ul className="space-y-3">
              <FooterLink to="/scan">{t('footer.scanNow')}</FooterLink>
              <FooterLink to="/fruits/avocado">{t('footer.fruitGuides')}</FooterLink>
              <FooterLink to="/">{t('footer.features')}</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-base mb-4 text-amber-200">{t('footer.company')}</h3>
            <ul className="space-y-3">
              <FooterLink to="/about">{t('footer.about')}</FooterLink>
              <FooterLink to="/about">{t('footer.careers')}</FooterLink>
              <FooterLink to="/about">{t('footer.contact')}</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-base mb-4 text-amber-200">{t('footer.legal')}</h3>
            <ul className="space-y-3">
              <FooterLink to="/">{t('footer.privacy')}</FooterLink>
              <FooterLink to="/">{t('footer.terms')}</FooterLink>
              <FooterLink to="/">{t('footer.cookies')}</FooterLink>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-indigo-700/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-indigo-200">
            © {new Date().getFullYear()} VeriFruit. {t('footer.rights')}
          </p>
          
          <div className="flex items-center gap-6">
            <Link to="/" className="text-indigo-200 hover:text-amber-300 transition-colors">
              Twitter
            </Link>
            <Link to="/" className="text-indigo-200 hover:text-amber-300 transition-colors">
              Instagram
            </Link>
            <Link to="/" className="text-indigo-200 hover:text-amber-300 transition-colors">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <li>
    <Link 
      to={to}
      className="text-indigo-200 hover:text-amber-300 transition-colors duration-200"
    >
      {children}
    </Link>
  </li>
);

export default Footer;
