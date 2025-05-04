import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FruitAnimation from "@/components/ui/FruitAnimation";
import InfoTabs from "@/components/ui/InfoTabs";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <>
      <Navbar />
      
      <main className="overflow-hidden">
        {/* Hero Section - improved mobile spacing */}
        <section className="relative min-h-[90vh] pt-20 md:pt-32 pb-12 md:pb-20 flex items-center">
          <FruitAnimation />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="animate-fade-in space-y-6 md:space-y-8">
                <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium">
                  AI-Powered Freshness Detection
                </span>
                
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight px-4">
                  Know Your Produce's <br className="hidden sm:block" />
                  <span className="text-primary">Freshness</span> Instantly
                </h1>
                
                <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
                  VeriFruit uses advanced AI to analyze your fruits and vegetables, 
                  telling you exactly how fresh they are and when they'll be at their peak ripeness.
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 px-4">
                  <Button 
                    asChild
                    size="lg" 
                    className="w-full sm:w-auto rounded-full bg-primary hover:bg-primary/90 px-6 py-6 sm:px-8 text-base"
                  >
                    <Link to="/scan" className="flex items-center justify-center">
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
                        className="mr-2 size-5"
                      >
                        <path d="M15 8h.01" />
                        <rect width="16" height="13" x="4" y="4" rx="2" />
                        <path d="m4 17 4-4a1 1 0 0 1 1.414 0l3.586 3.586a1 1 0 0 0 1.414 0l2.586-2.586 4 4" />
                        <path d="m4 17 4-4a1 1 0 0 1 1.414 0l.586.586" />
                      </svg>
                      Scan Your Produce
                    </Link>
                  </Button>
                  
                  <Button 
                    asChild
                    size="lg" 
                    variant="outline" 
                    className="w-full sm:w-auto rounded-full border-primary/20 text-foreground px-6 py-6 sm:px-8 text-base"
                  >
                    <Link to="/fruits/avocado">
                      View Guides
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className="mt-12 md:mt-24 animate-fade-in animation-delay-200">
                <p className="text-xs md:text-sm text-muted-foreground mb-6">
                  Trusted by produce enthusiasts everywhere
                </p>
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 px-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-6 md:h-8 w-20 md:w-24 rounded-md bg-muted animate-pulse"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Promotional Video Section */}
        <section className="py-12 md:py-20 px-4 md:px-8 bg-gradient-to-b from-white to-secondary">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium">
                Watch How It Works
              </span>
              
              <h2 className="text-2xl md:text-4xl font-bold mt-6 mb-4">
                See VeriFruit in Action
              </h2>
              
              <p className="text-sm md:text-lg text-muted-foreground">
                Discover how our technology detects freshness and helps you make smarter choices
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto overflow-hidden rounded-xl shadow-lg">
              <div className="relative w-full pt-[56.25%] bg-muted">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="48" 
                    height="48" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="text-primary/60 mb-4"
                  >
                    <circle cx="12" cy="12" r="10"/>
                    <polygon points="10 8 16 12 10 16 10 8"/>
                  </svg>
                  <p className="text-center text-muted-foreground">
                    See how our app analyzes fruits and vegetables to determine their freshness and optimal ripeness.
                  </p>
                  <Button 
                    asChild
                    size="lg" 
                    variant="secondary"
                    className="mt-4 rounded-full"
                  >
                    <Link to="/scan">Try it yourself</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Features Section - improved mobile layout */}
        <section className="py-12 md:py-16 px-4 md:px-8 bg-secondary">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
              <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium">
                Key Features
              </span>
              
              <h2 className="text-2xl md:text-4xl font-bold mt-6 mb-4">
                Smart Tools for Smarter Produce Choices
              </h2>
              
              <p className="text-sm md:text-lg text-muted-foreground">
                Our technology helps you reduce food waste, save money, and enjoy 
                fruits and vegetables at their peak ripeness every time.
              </p>
            </div>
            
            <InfoTabs />
          </div>
        </section>
        
        {/* How It Works - improved mobile spacing */}
        <section className="py-12 md:py-20 px-4 md:px-8">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
              <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium">
                Simple Process
              </span>
              
              <h2 className="text-2xl md:text-4xl font-bold mt-6 mb-4">
                How VeriFruit Works
              </h2>
              
              <p className="text-sm md:text-lg text-muted-foreground">
                Get instant freshness analysis in three easy steps
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: (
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
                      className="size-8"
                    >
                      <path d="M15 8h.01" />
                      <rect width="16" height="13" x="4" y="4" rx="2" />
                      <path d="m4 17 4-4a1 1 0 0 1 1.414 0l3.586 3.586a1 1 0 0 0 1.414 0l2.586-2.586 4 4" />
                      <path d="m4 17 4-4a1 1 0 0 1 1.414 0l.586.586" />
                    </svg>
                  ),
                  title: "Take a Photo",
                  description: "Snap a clear picture of your fruit or vegetable using our app."
                },
                {
                  icon: (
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
                      className="size-8"
                    >
                      <path d="M10.5 20.5 3 13l10-10 10 10-7.5 7.5a4 4 0 1 1-5 0Z" />
                      <circle cx="13" cy="13" r="3" />
                    </svg>
                  ),
                  title: "AI Analysis",
                  description: "Our advanced algorithms analyze the image to determine freshness and ripeness."
                },
                {
                  icon: (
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
                      className="size-8"
                    >
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M7 10h2v4" />
                      <path d="M12 10h2v4" />
                      <path d="M17 10v4" />
                    </svg>
                  ),
                  title: "Get Results",
                  description: "Receive detailed information about freshness, optimal usage, and storage recommendations."
                }
              ].map((step, index) => (
                <div 
                  key={index}
                  className="bg-secondary rounded-xl p-8 text-center relative overflow-hidden group"
                >
                  <div className="absolute -right-20 -top-20 w-40 h-40 bg-primary/5 rounded-full transition-transform duration-500 group-hover:scale-150"></div>
                  
                  <div className="relative">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                      {step.icon}
                    </div>
                    
                    <span className="absolute top-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-medium">
                      {index + 1}
                    </span>
                    
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section - improved mobile spacing */}
        <section className="py-12 md:py-16 px-4 md:px-8 bg-secondary">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto bg-primary rounded-xl md:rounded-2xl p-6 md:p-12 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)]"></div>
              
              <div className="relative z-10 space-y-4 md:space-y-6">
                <h2 className="text-2xl md:text-4xl font-bold">
                  Ready to Check Your Produce?
                </h2>
                
                <p className="text-primary-foreground/80 text-sm md:text-lg max-w-2xl mx-auto">
                  Start using VeriFruit today and never waste money on bad produce again.
                  Get detailed freshness analysis in seconds.
                </p>
                
                <Button 
                  asChild
                  size="lg" 
                  className="w-full sm:w-auto rounded-full bg-white text-primary hover:bg-white/90 px-6 py-6 sm:px-8 text-base mt-4"
                >
                  <Link to="/scan">
                    Get Started — It's Free
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
};

export default Index;
