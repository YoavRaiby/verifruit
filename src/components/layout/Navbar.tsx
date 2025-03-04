import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LanguageSelector from "./LanguageSelector";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Camera, Languages, Leaf, LogOut, Menu, User, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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
        ? "py-2 bg-white/90 backdrop-blur-md shadow-sm" 
        : "py-4 bg-transparent"
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-primary font-semibold text-2xl flex items-center">
            <Leaf className={`h-5 w-5 ${language === 'he' ? 'ml-1' : 'mr-1'} group-hover:rotate-12 transition-transform duration-300`} />
            VeriFruit
          </span>
        </Link>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden flex items-center" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-primary" />
          ) : (
            <Menu className="h-6 w-6 text-primary" />
          )}
        </button>
        
        {/* Mobile menu */}
        <div className={`fixed md:hidden inset-0 bg-white/95 backdrop-blur-lg z-40 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-full pointer-events-none"
        }`}>
          <div className="pt-20 p-6 h-full">
            <div className="flex flex-col space-y-4">
              {/* Language toggle for mobile */}
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100">
                <Button 
                  variant={language === 'en' ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setLanguage('en')}
                  className="flex-1"
                >
                  English
                </Button>
                <Button 
                  variant={language === 'he' ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setLanguage('he')}
                  className="flex-1"
                >
                  עברית
                </Button>
              </div>
              
              <MobileNavLink 
                to="/" 
                label={t('nav.home')} 
                pathname={location.pathname} 
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink 
                to="/scan" 
                label={t('nav.scan')} 
                pathname={location.pathname} 
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink 
                to="/guides" 
                label={t('nav.guides')} 
                pathname={location.pathname} 
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink 
                to="/about" 
                label={t('nav.about')} 
                pathname={location.pathname} 
                onClick={() => setIsMobileMenuOpen(false)}
              />
              
              <div className="pt-4 border-t border-gray-100">
                {currentUser ? (
                  <div className="flex flex-col space-y-3">
                    <div className="flex items-center gap-3 px-1">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={currentUser.photoURL || ""} alt={currentUser.displayName || "User"} />
                        <AvatarFallback>
                          {currentUser.displayName
                            ? currentUser.displayName.charAt(0).toUpperCase()
                            : currentUser.email
                            ? currentUser.email.charAt(0).toUpperCase()
                            : "U"}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{currentUser.displayName || currentUser.email}</span>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      className="justify-start px-1 py-2 h-auto"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate("/profile");
                      }}
                    >
                      <User className={`${language === 'he' ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                      <span>{t('nav.profile')}</span>
                    </Button>
                    
                    <Button 
                      variant="ghost" 
                      className="justify-start px-1 py-2 h-auto"
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <LogOut className={`${language === 'he' ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                      <span>{t('nav.logout')}</span>
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <Button
                      variant="ghost"
                      className="justify-start w-full"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate("/login");
                      }}
                    >
                      {t('nav.signin')}
                    </Button>
                    
                    <Button
                      className="w-full bg-primary text-white hover:bg-primary/90"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate("/register");
                      }}
                    >
                      {t('nav.signup')}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" label={t('nav.home')} pathname={location.pathname} />
          <NavLink to="/scan" label={t('nav.scan')} pathname={location.pathname} />
          <NavLink to="/guides" label={t('nav.guides')} pathname={location.pathname} />
          <NavLink to="/about" label={t('nav.about')} pathname={location.pathname} />
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          {/* Language Selector */}
          <LanguageSelector />
          
          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full overflow-hidden hover:bg-primary/10 transition-colors">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={currentUser.photoURL || ""} alt={currentUser.displayName || "User"} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {currentUser.displayName
                        ? currentUser.displayName.charAt(0).toUpperCase()
                        : currentUser.email
                        ? currentUser.email.charAt(0).toUpperCase()
                        : "U"}
                    </AvatarFallback>
                  </Avatar>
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
                <DropdownMenuItem onClick={() => navigate("/profile")} className="cursor-pointer">
                  <User className={`${language === 'he' ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                  <span>{t('nav.profile')}</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/scan")} className="cursor-pointer">
                  <Camera className={`${language === 'he' ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                  <span>{t('nav.scan')}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                  <LogOut className={`${language === 'he' ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                  <span>{t('nav.logout')}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="hover:bg-primary/10 hover:text-primary"
                onClick={() => navigate("/login")}
              >
                {t('nav.signin')}
              </Button>
              
              <Button
                size="sm"
                className="bg-primary text-white hover:bg-primary/90 shadow-sm"
                onClick={() => navigate("/register")}
              >
                {t('nav.signup')}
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
        isActive ? "text-primary font-medium" : "text-foreground/80 hover:text-foreground"
      }`}
      onClick={onClick}
    >
      {label}
    </Link>
  );
};

export default Navbar;
