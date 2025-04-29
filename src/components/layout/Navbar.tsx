
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Camera, LogOut, Menu, User, X, Instagram, Leaf } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [animateLeaf, setAnimateLeaf] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Leaf animation trigger
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimateLeaf(true);
      setTimeout(() => setAnimateLeaf(false), 2000);
    }, 6000);
    
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "py-2 bg-gradient-to-r from-white/95 via-fruit-green/5 to-white/95 backdrop-blur-md shadow-sm" 
        : "py-4 bg-transparent"
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group relative">
          <div className="relative">
            <img 
              src="/lovable-uploads/0d854ee9-f696-4de8-ad60-8415e6f7f5a9.png" 
              alt="VeriFruit Logo" 
              className="h-16 w-auto" 
            />
            <div className={`absolute -top-1 -right-1 transition-all duration-300 ${animateLeaf ? 'animate-float' : ''}`}>
              <Leaf className="h-6 w-6 text-vegetable-green" />
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="absolute left-16 top-1/2 -translate-y-1/2 hidden md:block">
              <span className="text-sm font-medium bg-gradient-to-r from-fruit-red via-fruit-orange to-vegetable-green bg-clip-text text-transparent">Fresh. Smart. Real.</span>
            </div>
          </div>
        </Link>
        
        <button 
          className="md:hidden flex items-center" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-fruit-red" />
          ) : (
            <Menu className="h-6 w-6 text-vegetable-green" />
          )}
        </button>
        
        <div className={`fixed md:hidden inset-0 bg-gradient-to-br from-white/95 via-fruit-yellow/5 to-white/95 backdrop-blur-lg z-40 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-full pointer-events-none"
        }`}>
          <div className="pt-20 p-6 h-full">
            <div className="flex flex-col space-y-4">
              <MobileNavLink 
                to="/" 
                label="Home" 
                pathname={location.pathname} 
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink 
                to="/scan" 
                label="Scan" 
                pathname={location.pathname} 
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink 
                to="/guides" 
                label="Produce Guides" 
                pathname={location.pathname} 
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink 
                to="/about" 
                label="About Us" 
                pathname={location.pathname} 
                onClick={() => setIsMobileMenuOpen(false)}
              />
              
              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://www.instagram.com/vertifriut"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fruit-orange hover:text-fruit-red transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-6 w-6" />
                </a>
              </div>
              
              <div className="pt-4 border-t border-fruit-yellow/20">
                {currentUser ? (
                  <div className="flex flex-col space-y-3">
                    <div className="flex items-center space-x-3 px-1">
                      <div className="h-8 w-8">
                        <Avatar className="h-8 w-8 ring-2 ring-offset-1 ring-vegetable-green/30">
                          <AvatarImage src={currentUser.photoURL || ""} alt="User avatar" />
                          <AvatarFallback className="bg-gradient-to-br from-vegetable-green/20 to-fruit-yellow/20">
                            {currentUser.displayName
                              ? currentUser.displayName.charAt(0).toUpperCase()
                              : currentUser.email
                              ? currentUser.email.charAt(0).toUpperCase()
                              : "U"}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <span className="font-medium">{currentUser.displayName || currentUser.email}</span>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      className="justify-start px-1 py-2 h-auto text-vegetable-green hover:text-vegetable-green/80 hover:bg-vegetable-green/10"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate("/profile");
                      }}
                    >
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Button>
                    
                    <Button 
                      variant="ghost" 
                      className="justify-start px-1 py-2 h-auto text-fruit-red hover:text-fruit-red/80 hover:bg-fruit-red/10"
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <Button
                      variant="ghost"
                      className="justify-start w-full text-vegetable-green hover:bg-vegetable-green/10"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate("/login");
                      }}
                    >
                      Sign In
                    </Button>
                    
                    <Button
                      className="w-full bg-gradient-to-r from-vegetable-green to-fruit-yellow hover:opacity-90 text-white shadow-md"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate("/register");
                      }}
                    >
                      Get Started
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" label="Home" pathname={location.pathname} />
          <NavLink to="/scan" label="Scan" pathname={location.pathname} />
          <NavLink to="/guides" label="Produce Guides" pathname={location.pathname} />
          <NavLink to="/about" label="About Us" pathname={location.pathname} />
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.instagram.com/vertifriut"
            target="_blank"
            rel="noopener noreferrer"
            className="text-fruit-orange hover:text-fruit-red transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-6 w-6" />
          </a>
          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full overflow-hidden hover:bg-vegetable-green/10 transition-colors">
                  <div className="h-10 w-10">
                    <Avatar className="h-10 w-10 ring-2 ring-offset-1 ring-vegetable-green/30">
                      <AvatarImage src={currentUser.photoURL || ""} alt="User avatar" />
                      <AvatarFallback className="bg-gradient-to-br from-vegetable-green/20 to-fruit-yellow/20 text-vegetable-green">
                        {currentUser.displayName
                          ? currentUser.displayName.charAt(0).toUpperCase()
                          : currentUser.email
                          ? currentUser.email.charAt(0).toUpperCase()
                          : "U"}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    {currentUser.displayName && (
                      <p className="font-medium">{currentUser.displayName}</p>
                    )}
                    {currentUser.email && (
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {currentUser.email}
                      </p>
                    )}
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <button 
                    className="flex w-full items-center text-vegetable-green cursor-pointer"
                    onClick={() => navigate("/profile")}
                  >
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </button>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <button 
                    className="flex w-full items-center text-fruit-orange cursor-pointer"
                    onClick={() => navigate("/scan")}
                  >
                    <Camera className="mr-2 h-4 w-4" />
                    <span>Scan</span>
                  </button>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <button 
                    className="flex w-full items-center text-fruit-red cursor-pointer"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="hover:bg-vegetable-green/10 hover:text-vegetable-green text-vegetable-green/80"
                onClick={() => navigate("/login")}
              >
                Sign In
              </Button>
              
              <Button
                size="sm"
                className="bg-gradient-to-r from-vegetable-green to-fruit-yellow hover:opacity-90 text-white shadow-sm"
                onClick={() => navigate("/register")}
              >
                Get Started
              </Button>
            </>
          )}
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
        isActive 
          ? "text-vegetable-green font-medium" 
          : "text-foreground/80 hover:text-fruit-orange"
      }`}
    >
      {label}
      {isActive && (
        <span className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-vegetable-green to-fruit-yellow w-full rounded-full" />
      )}
    </Link>
  );
};

const MobileNavLink = ({ 
  to, 
  label, 
  pathname, 
  onClick 
}: { 
  to: string; 
  label: string; 
  pathname: string;
  onClick: () => void;
}) => {
  const isActive = pathname === to || (to !== "/" && pathname.startsWith(to));
  
  return (
    <Link
      to={to}
      className={`flex items-center py-2 px-1 text-lg transition-colors duration-200 ${
        isActive 
          ? "text-vegetable-green font-medium" 
          : "text-foreground/80 hover:text-fruit-orange"
      }`}
      onClick={onClick}
    >
      {label}
      {isActive && (
        <Leaf className="ml-2 h-4 w-4 text-vegetable-green animate-pulse-subtle" />
      )}
    </Link>
  );
};

export default Navbar;
