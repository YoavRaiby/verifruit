
import { Link } from "react-router-dom";
import { Instagram, Youtube } from "lucide-react";
import TikTokIcon from "../icons/TikTokIcon";
import { useIsMobile } from "@/hooks/use-mobile";

const Footer = () => {
  const isMobile = useIsMobile();
  
  return (
    <footer className="bg-gradient-to-r from-fruit-purple to-vegetable-purple py-8 sm:py-16 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
          <div className="col-span-2 sm:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="/lovable-uploads/d810e3bb-5bcb-454d-a39c-c64f78f2cc94.png" 
                alt="VeriFruit Logo" 
                className="h-8 sm:h-10 w-auto brightness-150 filter" 
              />
            </Link>
            <p className="mt-3 sm:mt-4 text-indigo-200 text-xs sm:text-sm">
              AI-powered freshness detection for fruits and vegetables.
            </p>
          </div>
          
          <div>
            <h3 className="font-medium text-sm sm:text-base mb-2 sm:mb-4 text-fruit-yellow">Product</h3>
            <ul className="space-y-2 sm:space-y-3">
              <FooterLink to="/scan">Scan Now</FooterLink>
              <FooterLink to="/fruits/avocado">Fruit Guides</FooterLink>
              <FooterLink to="/">Features</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-sm sm:text-base mb-2 sm:mb-4 text-vegetable-yellow">Company</h3>
            <ul className="space-y-2 sm:space-y-3">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/about">Careers</FooterLink>
              <FooterLink to="/about">Contact</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-sm sm:text-base mb-2 sm:mb-4 text-fruit-orange">Legal</h3>
            <ul className="space-y-2 sm:space-y-3">
              <FooterLink to="/">Privacy</FooterLink>
              <FooterLink to="/">Terms</FooterLink>
              <FooterLink to="/">Cookies</FooterLink>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 sm:mt-16 pt-6 sm:pt-8 border-t border-indigo-700/40 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-indigo-200">
            © {new Date().getFullYear()} VeriFruit. All rights reserved.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/" className="text-indigo-200 hover:text-fruit-yellow transition-colors text-xs sm:text-sm">
              Twitter
            </Link>
            <a 
              href="https://www.instagram.com/verifruit_?igsh=YWE3dHEyeWNhN3Fm" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-200 hover:text-fruit-orange transition-colors flex items-center gap-1"
            >
              <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-xs sm:text-sm">Instagram</span>
            </a>
            <a 
              href="https://www.tiktok.com/@verifruitofficial?_t=ZS-8w5M53NVjGb&_r=1" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-200 hover:text-vegetable-green transition-colors flex items-center gap-1"
            >
              <TikTokIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-xs sm:text-sm">TikTok</span>
            </a>
            <a 
              href="https://youtu.be/Mt7D_LdzJYs" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-200 hover:text-fruit-red transition-colors flex items-center gap-1"
            >
              <Youtube className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-xs sm:text-sm">YouTube</span>
            </a>
            <Link to="/" className="text-indigo-200 hover:text-vegetable-green transition-colors text-xs sm:text-sm">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Fix FooterLink component to explicitly handle children prop
const FooterLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <li>
    <Link 
      to={to}
      className="text-indigo-200 hover:text-fruit-yellow transition-colors duration-200 text-xs sm:text-sm"
    >
      {children}
    </Link>
  </li>
);

export default Footer;
