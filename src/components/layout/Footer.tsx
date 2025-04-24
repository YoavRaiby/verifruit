
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-fruit-purple to-vegetable-purple py-12 md:py-16 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          <div className="col-span-2 md:col-span-1 mb-6 md:mb-0">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-fruit-yellow font-semibold text-xl md:text-2xl">VeriFruit</span>
            </Link>
            <p className="mt-4 text-indigo-200 text-xs md:text-sm">
              AI-powered freshness detection for fruits and vegetables.
            </p>
          </div>
          
          <div>
            <h3 className="font-medium text-sm md:text-base mb-3 md:mb-4 text-fruit-yellow">Product</h3>
            <ul className="space-y-2 md:space-y-3">
              <FooterLink to="/scan">Scan Now</FooterLink>
              <FooterLink to="/fruits/avocado">Fruit Guides</FooterLink>
              <FooterLink to="/">Features</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-sm md:text-base mb-3 md:mb-4 text-vegetable-yellow">Company</h3>
            <ul className="space-y-2 md:space-y-3">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/about">Careers</FooterLink>
              <FooterLink to="/about">Contact</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-sm md:text-base mb-3 md:mb-4 text-fruit-orange">Legal</h3>
            <ul className="space-y-2 md:space-y-3">
              <FooterLink to="/">Privacy</FooterLink>
              <FooterLink to="/">Terms</FooterLink>
              <FooterLink to="/">Cookies</FooterLink>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-6 md:pt-8 border-t border-indigo-700/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs md:text-sm text-indigo-200 text-center md:text-left">
            © {new Date().getFullYear()} VeriFruit. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4 md:gap-6">
            <Link to="/" className="text-xs md:text-sm text-indigo-200 hover:text-fruit-yellow transition-colors">
              Twitter
            </Link>
            <a 
              href="https://www.instagram.com/vertifriut" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs md:text-sm text-indigo-200 hover:text-fruit-orange transition-colors flex items-center gap-1"
            >
              <Instagram className="h-4 md:h-5 w-4 md:w-5" />
              Instagram
            </a>
            <Link to="/" className="text-xs md:text-sm text-indigo-200 hover:text-vegetable-green transition-colors">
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
      className="text-xs md:text-sm text-indigo-200 hover:text-fruit-yellow transition-colors duration-200"
    >
      {children}
    </Link>
  </li>
);

export default Footer;
