
import { Link } from "react-router-dom";
import { Instagram, Youtube } from "lucide-react";
import TikTokIcon from "../icons/TikTokIcon";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-fruit-purple to-vegetable-purple py-16 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="/lovable-uploads/d810e3bb-5bcb-454d-a39c-c64f78f2cc94.png" 
                alt="VeriFruit Logo" 
                className="h-10 w-auto brightness-150 filter" 
              />
            </Link>
            <p className="mt-4 text-indigo-200 text-sm">
              AI-powered freshness detection for fruits and vegetables.
            </p>
          </div>
          
          <div>
            <h3 className="font-medium text-base mb-4 text-fruit-yellow">Product</h3>
            <ul className="space-y-3">
              <FooterLink to="/scan">Scan Now</FooterLink>
              <FooterLink to="/fruits/avocado">Fruit Guides</FooterLink>
              <FooterLink to="/">Features</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-base mb-4 text-vegetable-yellow">Company</h3>
            <ul className="space-y-3">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/about">Careers</FooterLink>
              <FooterLink to="/about">Contact</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-base mb-4 text-fruit-orange">Legal</h3>
            <ul className="space-y-3">
              <FooterLink to="/">Privacy</FooterLink>
              <FooterLink to="/">Terms</FooterLink>
              <FooterLink to="/">Cookies</FooterLink>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-indigo-700/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-indigo-200">
            © {new Date().getFullYear()} VeriFruit. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <Link to="/" className="text-indigo-200 hover:text-fruit-yellow transition-colors">
              Twitter
            </Link>
            <a 
              href="https://www.instagram.com/verifruit_?igsh=YWE3dHEyeWNhN3Fm" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-200 hover:text-fruit-orange transition-colors flex items-center gap-1"
            >
              <Instagram className="h-5 w-5" />
              Instagram
            </a>
            <a 
              href="https://www.tiktok.com/@verifruitofficial?_t=ZS-8w5M53NVjGb&_r=1" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-200 hover:text-vegetable-green transition-colors flex items-center gap-1"
            >
              <TikTokIcon className="h-5 w-5" />
              TikTok
            </a>
            <a 
              href="https://youtu.be/Mt7D_LdzJYs" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-200 hover:text-fruit-red transition-colors flex items-center gap-1"
            >
              <Youtube className="h-5 w-5" />
              YouTube
            </a>
            <Link to="/" className="text-indigo-200 hover:text-vegetable-green transition-colors">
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
      className="text-indigo-200 hover:text-fruit-yellow transition-colors duration-200"
    >
      {children}
    </Link>
  </li>
);

export default Footer;
