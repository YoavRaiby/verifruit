
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "py-3 bg-white/90 backdrop-blur-md shadow-sm" : "py-6 bg-transparent"
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-primary font-semibold text-2xl">VeriFruit</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" label="Home" pathname={location.pathname} />
          <NavLink to="/scan" label="Scan" pathname={location.pathname} />
          <NavLink to="/fruits/avocado" label="Avocado Guide" pathname={location.pathname} />
          <NavLink to="/about" label="About Us" pathname={location.pathname} />
        </nav>
        
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="hidden md:flex"
          >
            Sign In
          </Button>
          
          <Button
            size="sm"
            className="bg-primary text-white hover:bg-primary/90"
          >
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
};

const NavLink = ({ to, label, pathname }: { to: string; label: string; pathname: string }) => {
  const isActive = pathname === to || (to !== "/" && pathname.startsWith(to));
  
  return (
    <Link
      to={to}
      className={`relative py-1 text-base transition-colors duration-200 ${
        isActive ? "text-primary font-medium" : "text-foreground/80 hover:text-foreground"
      }`}
    >
      {label}
      {isActive && (
        <span className="absolute -bottom-1 left-0 h-0.5 bg-primary w-full rounded-full" />
      )}
    </Link>
  );
};

export default Navbar;
