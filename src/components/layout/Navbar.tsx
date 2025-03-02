import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import Logo from "@/components/ui/Logo";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { currentUser } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollThreshold = 50;
      setScrolled(window.scrollY > scrollThreshold);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <Logo width={150} height={50} />
          </Link>

          <nav className="hidden lg:flex items-center space-x-6">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/guides" className="text-sm font-medium hover:text-primary transition-colors">
              Guides
            </Link>
            <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            {currentUser ? (
              <>
                <Link to="/profile">
                  <Button variant="ghost" size="sm">
                    My Profile
                  </Button>
                </Link>
                <Link to="/scan">
                  <Button size="sm">
                    Scan Produce
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Log In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          <div className="lg:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-menu"
              >
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="bg-white/95 backdrop-blur-md py-4 px-6 lg:hidden">
          <nav className="flex flex-col space-y-3">
            <Link to="/" className="block text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/guides" className="block text-sm font-medium hover:text-primary transition-colors">
              Guides
            </Link>
            <Link to="/about" className="block text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
            {currentUser ? (
              <>
                <Link to="/profile" className="block text-sm font-medium hover:text-primary transition-colors">
                  My Profile
                </Link>
                <Link to="/scan" className="block text-sm font-medium hover:text-primary transition-colors">
                  Scan Produce
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="block text-sm font-medium hover:text-primary transition-colors">
                  Log In
                </Link>
                <Link to="/register" className="block text-sm font-medium hover:text-primary transition-colors">
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
