
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutUs = () => {
  const { t, language } = useLanguage();
  
  return (
    <>
      <Navbar />
      
      <main className={`pt-32 pb-20 ${language === 'he' ? 'text-right' : ''}`}>
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              {t('about.hero.subtitle')}
            </span>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t('about.hero.title').split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-primary">{t('about.hero.title').split(' ').slice(-1)}</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('about.hero.description')}
            </p>
          </div>
          
          {/* Our Story */}
          <section className="max-w-4xl mx-auto mb-20">
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${language === 'he' ? 'flex-row-reverse' : ''}`}>
              <div>
                <h2 className="text-3xl font-bold mb-4">{t('about.story.title')}</h2>
                <p className="text-muted-foreground mb-4">
                  {t('about.story.p1')}
                </p>
                <p className="text-muted-foreground mb-4">
                  {t('about.story.p2')}
                </p>
                <p className="text-muted-foreground">
                  {t('about.story.p3')}
                </p>
              </div>
              
              <div className="rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
                  alt="Two people looking at a laptop" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>
          
          {/* Our Mission */}
          <section className="max-w-4xl mx-auto mb-20 bg-secondary rounded-2xl p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4">{t('about.mission.title')}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t('about.mission.description')}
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
                      className="size-6"
                    >
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                      <path d="m7 10 3 3 7-7" />
                    </svg>
                  ),
                  title: t('about.mission.reduce'),
                  description: t('about.mission.reduce.desc')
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
                      className="size-6"
                    >
                      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                      <line x1="4" x2="4" y1="22" y2="15" />
                    </svg>
                  ),
                  title: t('about.mission.educate'),
                  description: t('about.mission.educate.desc')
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
                      className="size-6"
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  ),
                  title: t('about.mission.promote'),
                  description: t('about.mission.promote.desc')
                }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
          
          {/* Team Section */}
          <section className="max-w-4xl mx-auto mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">{t('about.team.title')}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t('about.team.description')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Orel Yosef",
                  role: "Chief Product Officer",
                  image: "/lovable-uploads/4a5972a0-437c-4ede-bd1f-d6a89943832d.png"
                },
                {
                  name: "Einav Alex",
                  role: "Co-founder & CEO",
                  image: "/lovable-uploads/7482b9e5-09cc-4d65-93e3-fbe84c2f6804.png"
                },
                {
                  name: "Yoav Raiby",
                  role: "Co-founder & CEO",
                  image: "/lovable-uploads/2abd7849-31b2-4390-8f18-25b1bb593d11.png"
                }
              ].map((person, i) => (
                <div key={i} className="group">
                  <div className="rounded-xl overflow-hidden mb-4 aspect-square bg-secondary">
                    <img 
                      src={person.image} 
                      alt={person.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-lg font-semibold">{person.name}</h3>
                  <p className="text-muted-foreground">{person.role}</p>
                </div>
              ))}
            </div>
          </section>
          
          {/* Values Section */}
          <section className="max-w-4xl mx-auto mb-20">
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${language === 'he' ? 'md:flex-row-reverse' : ''}`}>
              <div className="rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=800&q=80"
                  alt="Person holding light bulb" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div>
                <h2 className="text-3xl font-bold mb-4">{t('about.values.title')}</h2>
                
                <div className="space-y-4">
                  <div className="bg-secondary p-4 rounded-lg">
                    <h3 className="font-semibold mb-1">{t('about.values.innovation')}</h3>
                    <p className="text-muted-foreground text-sm">
                      {t('about.values.innovation.desc')}
                    </p>
                  </div>
                  
                  <div className="bg-secondary p-4 rounded-lg">
                    <h3 className="font-semibold mb-1">{t('about.values.sustainability')}</h3>
                    <p className="text-muted-foreground text-sm">
                      {t('about.values.sustainability.desc')}
                    </p>
                  </div>
                  
                  <div className="bg-secondary p-4 rounded-lg">
                    <h3 className="font-semibold mb-1">{t('about.values.accessibility')}</h3>
                    <p className="text-muted-foreground text-sm">
                      {t('about.values.accessibility.desc')}
                    </p>
                  </div>
                  
                  <div className="bg-secondary p-4 rounded-lg">
                    <h3 className="font-semibold mb-1">{t('about.values.quality')}</h3>
                    <p className="text-muted-foreground text-sm">
                      {t('about.values.quality.desc')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          
          {/* Contact CTA */}
          <section className="max-w-4xl mx-auto">
            <div className="bg-primary rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)]"></div>
              
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  {t('about.cta.title')}
                </h2>
                
                <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
                  {t('about.cta.description')}
                </p>
                
                <div className="flex flex-wrap justify-center gap-4">
                  <Button 
                    size="lg" 
                    className="rounded-full bg-white text-primary hover:bg-white/90 px-8"
                  >
                    {t('about.cta.contact')}
                  </Button>
                  
                  <Button 
                    asChild
                    size="lg" 
                    variant="outline" 
                    className="rounded-full border-white text-white hover:bg-white/10 px-8"
                  >
                    <Link to="/scan">
                      {t('about.cta.try')}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default AboutUs;
