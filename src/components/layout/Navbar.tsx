// נאבבר - רכיב התפריט העליון של האפליקציה
// מכיל את הניווט הראשי, כפתורי התחברות והתנתקות, וקישורים לרשתות חברתיות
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
import { Camera, LogOut, Menu, User, X, Instagram, Youtube } from "lucide-react";
import TikTokIcon from "../icons/TikTokIcon";

const Navbar = () => {
  // מצב האם המשתמש גלל מטה (לשינוי עיצוב הנאבבר)
  const [isScrolled, setIsScrolled] = useState(false);
  // מצב האם התפריט הנייד פתוח
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  // נתוני המשתמש המחובר ופונקציית ההתנתקות מהקונטקסט של אימות
  const { currentUser, logout } = useAuth();
  
  // מאזין לאירוע גלילה כדי לשנות את עיצוב הנאבבר
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // פונקציה לטיפול בהתנתקות
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    // כותרת העמוד - קבועה בחלק העליון עם אפקט שקיפות בהתאם לגלילה
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "py-2 bg-white/90 backdrop-blur-md shadow-sm" 
        : "py-4 bg-transparent"
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* לוגו עם קישור לדף הבית */}
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src={`${import.meta.env.BASE_URL}lovable-uploads/d810e3bb-5bcb-454d-a39c-c64f78f2cc94.png`} 
            alt="VeriFruit Logo" 
            className="h-10 w-auto transition-transform duration-300 group-hover:scale-105" 
          />
        </Link>
        
        {/* כפתור פתיחת תפריט בגרסה הניידת */}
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
        
        {/* תפריט נייד - מוצג רק במסכים קטנים */}
        <div className={`fixed md:hidden inset-0 bg-white/95 backdrop-blur-lg z-40 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-full pointer-events-none"
        }`}>
          <div className="pt-20 p-6 h-full">
            <div className="flex flex-col space-y-4">
              {/* לוגו גדול בתפריט הנייד */}
              <div className="flex justify-center mb-6">
                <img 
                  src={`${import.meta.env.BASE_URL}lovable-uploads/d810e3bb-5bcb-454d-a39c-c64f78f2cc94.png`} 
                  alt="VeriFruit Logo" 
                  className="h-12 w-auto" 
                />
              </div>
              
              {/* קישורי ניווט בתפריט הנייד */}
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
              
              {/* קישורים לרשתות חברתיות בתפריט הנייד */}
              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://www.instagram.com/verifruit_?igsh=YWE3dHEyeWNhN3Fm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-fruit-orange transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="https://www.tiktok.com/@verifruitofficial?_t=ZS-8w5M53NVjGb&_r=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-vegetable-green transition-colors"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="h-6 w-6" />
                </a>
                <a
                  href="https://youtu.be/Mt7D_LdzJYs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-fruit-red transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="h-6 w-6" />
                </a>
              </div>
              
              {/* חלק תחתון של התפריט הנייד - התחברות/התנתקות */}
              <div className="pt-4 border-t border-gray-100">
                {currentUser ? (
                  <div className="flex flex-col space-y-3">
                    {/* מידע על המשתמש המחובר */}
                    <div className="flex items-center space-x-3 px-1">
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
                    
                    {/* קישור לפרופיל */}
                    <Button 
                      variant="ghost" 
                      className="justify-start px-1 py-2 h-auto"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate("/profile");
                      }}
                    >
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Button>
                    
                    {/* כפתור התנתקות */}
                    <Button 
                      variant="ghost" 
                      className="justify-start px-1 py-2 h-auto"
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
                    {/* כפתורי התחברות והרשמה למשתמש לא מחובר */}
                    <Button
                      variant="ghost"
                      className="justify-start w-full"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate("/login");
                      }}
                    >
                      Sign In
                    </Button>
                    
                    <Button
                      className="w-full bg-primary text-white hover:bg-primary/90"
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
        
        {/* תפריט ניווט - מוצג רק במסכים בינוניים ומעלה */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" label="Home" pathname={location.pathname} />
          <NavLink to="/scan" label="Scan" pathname={location.pathname} />
          <NavLink to="/guides" label="Produce Guides" pathname={location.pathname} />
          <NavLink to="/about" label="About Us" pathname={location.pathname} />
        </nav>
        
        {/* אזור הפרופיל וקישורים לרשתות חברתיות - מוצג רק במסכים בינוניים ומעלה */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.instagram.com/verifruit_?igsh=YWE3dHEyeWNhN3Fm"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-fruit-orange transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-6 w-6" />
          </a>
          <a
            href="https://www.tiktok.com/@verifruitofficial?_t=ZS-8w5M53NVjGb&_r=1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-vegetable-green transition-colors"
            aria-label="TikTok"
          >
            <TikTokIcon className="h-6 w-6" />
          </a>
          <a
            href="https://youtu.be/Mt7D_LdzJYs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-fruit-red transition-colors"
            aria-label="YouTube"
          >
            <Youtube className="h-6 w-6" />
          </a>
          {currentUser ? (
            // תפריט נפתח למשתמש מחובר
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
                <DropdownMenuItem asChild>
                  <div className="cursor-pointer flex items-center" onClick={() => navigate("/profile")}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <div className="cursor-pointer flex items-center" onClick={() => navigate("/scan")}>
                    <Camera className="mr-2 h-4 w-4" />
                    <span>Scan</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <div className="cursor-pointer flex items-center" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            // כפתורי התחברות והרשמה למשתמש לא מחובר
            <>
              <Button
                variant="ghost"
                size="sm"
                className="hover:bg-primary/10 hover:text-primary"
                onClick={() => navigate("/login")}
              >
                Sign In
              </Button>
              
              <Button
                size="sm"
                className="bg-primary text-white hover:bg-primary/90 shadow-sm"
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

// רכיב קישור ניווט - משמש בתפריט רגיל
const NavLink = ({ to, label, pathname }: { to: string; label: string; pathname: string }) => {
  // בדיקה האם הקישור פעיל (מתאים לנתיב הנוכחי)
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

// רכיב קישור ניווט נייד - משמש בתפריט הנייד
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
  // בדיקה האם הקישור פעיל (מתאים לנתיב הנוכחי)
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
