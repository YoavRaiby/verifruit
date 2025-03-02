
import { Link } from "react-router-dom";
import Logo from "@/components/ui/Logo";

const Footer = () => {
  return (
    <footer className="bg-secondary py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <Logo width={150} height={50} />
            </Link>
            <p className="mt-4 text-muted-foreground text-sm">
              AI-powered freshness detection for fruits and vegetables.
            </p>
          </div>
          
          <div>
            <h3 className="font-medium text-base mb-4">Product</h3>
            <ul className="space-y-3">
              <FooterLink to="/scan">Scan Now</FooterLink>
              <FooterLink to="/fruits/avocado">Fruit Guides</FooterLink>
              <FooterLink to="/">Features</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-base mb-4">Company</h3>
            <ul className="space-y-3">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/about">Careers</FooterLink>
              <FooterLink to="/about">Contact</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-base mb-4">Legal</h3>
            <ul className="space-y-3">
              <FooterLink to="/">Privacy</FooterLink>
              <FooterLink to="/">Terms</FooterLink>
              <FooterLink to="/">Cookies</FooterLink>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} VeriFruit. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <Link to="/" className="text-foreground/70 hover:text-foreground transition-colors">
              Twitter
            </Link>
            <Link to="/" className="text-foreground/70 hover:text-foreground transition-colors">
              Instagram
            </Link>
            <Link to="/" className="text-foreground/70 hover:text-foreground transition-colors">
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
      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
    >
      {children}
    </Link>
  </li>
);

export default Footer;
