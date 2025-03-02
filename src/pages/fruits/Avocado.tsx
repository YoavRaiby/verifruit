
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import RipenessGuide from "@/components/ui/RipenessGuide";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { avocadoData } from "@/lib/produce-catalog";

const Avocado = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-2">
                  Fruit Guide
                </span>
                <h1 className="text-3xl md:text-4xl font-bold">Avocado</h1>
              </div>
              
              <Button asChild variant="outline">
                <Link to="/scan">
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
                    className="mr-2 size-4"
                  >
                    <path d="M15 8h.01" />
                    <rect width="16" height="13" x="4" y="4" rx="2" />
                    <path d="m4 17 4-4a1 1 0 0 1 1.414 0l3.586 3.586a1 1 0 0 0 1.414 0l2.586-2.586 4 4" />
                    <path d="m4 17 4-4a1 1 0 0 1 1.414 0l.586.586" />
                  </svg>
                  Scan Avocado
                </Link>
              </Button>
            </div>
            
            {/* Hero Section */}
            <div className="relative rounded-2xl overflow-hidden h-96 mb-16">
              <img 
                src="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=1200&q=80" 
                alt="Avocados" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
                <div className="p-8 md:p-12 max-w-lg">
                  <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">
                    The Perfect Avocado
                  </h2>
                  <p className="text-white/90 mb-6">
                    Learn how to select, store, and enjoy avocados at their peak ripeness.
                    Our comprehensive guide helps you get the most from this nutritious superfood.
                  </p>
                  <Button className="bg-white hover:bg-white/90 text-primary">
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
                      className="mr-2 size-4"
                    >
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    Scan to Check
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Ripeness Guide */}
          <section className="mb-16">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                Avocado Ripeness
              </span>
              
              <h2 className="text-3xl font-bold mb-4">
                Ripeness Color Guide
              </h2>
              
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Learn to identify the perfect avocado by color and feel.
                Each stage has ideal uses and storage recommendations.
              </p>
            </div>
            
            <RipenessGuide 
              stages={avocadoData.ripeness || []} 
              produceName="Avocado" 
              defaultStage="perfect"
            />
          </section>
          
          {/* Tips Section */}
          <section className="max-w-4xl mx-auto mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-secondary rounded-xl p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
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
                    className="size-6"
                  >
                    <path d="M2.5 18.5A9 9 0 1 1 16 13l-7 5-4-3z" />
                    <circle cx="9" cy="9" r="1" />
                    <path d="m14 9-3 2-2-2" />
                  </svg>
                </div>
                
                <h3 className="text-xl font-semibold mb-4">Storage Tips</h3>
                
                <ul className="space-y-3">
                  <li className="flex gap-3">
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
                      className="size-5 text-primary shrink-0 mt-0.5"
                    >
                      <path d="m8 12 2 2 5-5" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                    <span>Store unripe avocados at room temperature</span>
                  </li>
                  <li className="flex gap-3">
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
                      className="size-5 text-primary shrink-0 mt-0.5"
                    >
                      <path d="m8 12 2 2 5-5" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                    <span>To speed up ripening, place in a paper bag with a banana or apple</span>
                  </li>
                  <li className="flex gap-3">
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
                      className="size-5 text-primary shrink-0 mt-0.5"
                    >
                      <path d="m8 12 2 2 5-5" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                    <span>Ripe avocados can be refrigerated for 2-3 days</span>
                  </li>
                  <li className="flex gap-3">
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
                      className="size-5 text-primary shrink-0 mt-0.5"
                    >
                      <path d="m8 12 2 2 5-5" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                    <span>Keep cut avocado with the pit and lemon juice to prevent browning</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-secondary rounded-xl p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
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
                    className="size-6"
                  >
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                  </svg>
                </div>
                
                <h3 className="text-xl font-semibold mb-4">Selection Method</h3>
                
                <ul className="space-y-3">
                  <li className="flex gap-3">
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
                      className="size-5 text-primary shrink-0 mt-0.5"
                    >
                      <path d="M18 6H5C3.34315 6 2 7.34315 2 9V17C2 18.6569 3.34315 20 5 20H19C20.6569 20 22 18.6569 22 17V13C22 11.3431 20.6569 10 19 10H9" />
                      <path d="M6 10V5C6 4.44772 6.44772 4 7 4H18C18.5523 4 19 4.44772 19 5V6" />
                    </svg>
                    <span>Gently press the avocado with your palm, not your fingers</span>
                  </li>
                  <li className="flex gap-3">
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
                      className="size-5 text-primary shrink-0 mt-0.5"
                    >
                      <path d="M18 6H5C3.34315 6 2 7.34315 2 9V17C2 18.6569 3.34315 20 5 20H19C20.6569 20 22 18.6569 22 17V13C22 11.3431 20.6569 10 19 10H9" />
                      <path d="M6 10V5C6 4.44772 6.44772 4 7 4H18C18.5523 4 19 4.44772 19 5V6" />
                    </svg>
                    <span>Check under the stem cap - green means it's ripe</span>
                  </li>
                  <li className="flex gap-3">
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
                      className="size-5 text-primary shrink-0 mt-0.5"
                    >
                      <path d="M18 6H5C3.34315 6 2 7.34315 2 9V17C2 18.6569 3.34315 20 5 20H19C20.6569 20 22 18.6569 22 17V13C22 11.3431 20.6569 10 19 10H9" />
                      <path d="M6 10V5C6 4.44772 6.44772 4 7 4H18C18.5523 4 19 4.44772 19 5V6" />
                    </svg>
                    <span>Avoid avocados with dark sunken spots or cracks</span>
                  </li>
                  <li className="flex gap-3">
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
                      className="size-5 text-primary shrink-0 mt-0.5"
                    >
                      <path d="M18 6H5C3.34315 6 2 7.34315 2 9V17C2 18.6569 3.34315 20 5 20H19C20.6569 20 22 18.6569 22 17V13C22 11.3431 20.6569 10 19 10H9" />
                      <path d="M6 10V5C6 4.44772 6.44772 4 7 4H18C18.5523 4 19 4.44772 19 5V6" />
                    </svg>
                    <span>Use VeriFruit's scanner for the most accurate assessment</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
          
          {/* Nutritional Info */}
          <section className="max-w-4xl mx-auto mb-16">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                Nutrition
              </span>
              
              <h2 className="text-3xl font-bold mb-4">
                Nutritional Benefits
              </h2>
              
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Avocados are packed with nutrients that support overall health
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "Good Fats", value: "15g", desc: "Monounsaturated fats" },
                { name: "Fiber", value: "7g", desc: "13% of daily needs" },
                { name: "Potassium", value: "485mg", desc: "More than bananas" },
                { name: "Vitamin K", value: "26%", desc: "Of daily needs" },
              ].map((item, i) => (
                <div key={i} className="bg-secondary rounded-xl p-6 text-center">
                  <h3 className="text-lg font-medium mb-2">{item.name}</h3>
                  <p className="text-3xl font-bold text-primary mb-1">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
          
          {/* CTA */}
          <section className="max-w-4xl mx-auto">
            <div className="bg-primary rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)]"></div>
              
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Scan Your Avocado Now
                </h2>
                
                <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
                  Get a precise assessment of your avocado's ripeness and freshness in seconds.
                </p>
                
                <Button 
                  asChild
                  size="lg" 
                  className="rounded-full bg-white text-primary hover:bg-white/90 px-8"
                >
                  <Link to="/scan">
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
                      <path d="m4 17 4-4a1 1 0 0 1 1.414 0l .586.586" />
                    </svg>
                    Scan Now
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default Avocado;
