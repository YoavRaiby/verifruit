
import { useEffect, useState } from 'react';

type Vegetable = {
  id: number;
  image: string;
  size: string;
  delay: string;
  duration: string;
  initialPosition: {
    top: string;
    left: string;
  };
};

const vegetables: Vegetable[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=150&q=80",
    size: "w-12 h-12 md:w-16 md:h-16",
    delay: "animation-delay-100",
    duration: "6s",
    initialPosition: { top: "10%", left: "25%" }
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1603431777007-20ee6017e8b1?auto=format&fit=crop&w=150&q=80",
    size: "w-10 h-10 md:w-14 md:h-14",
    delay: "animation-delay-200",
    duration: "7s",
    initialPosition: { top: "20%", left: "70%" }
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=150&q=80",
    size: "w-14 h-14 md:w-20 md:h-20",
    delay: "animation-delay-300",
    duration: "8s",
    initialPosition: { top: "45%", left: "20%" }
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=150&q=80",
    size: "w-12 h-12 md:w-16 md:h-16",
    delay: "animation-delay-400",
    duration: "9s",
    initialPosition: { top: "35%", left: "80%" }
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1583687355032-89b902b7335f?auto=format&fit=crop&w=150&q=80",
    size: "w-10 h-10 md:w-18 md:h-18",
    delay: "animation-delay-500",
    duration: "7.5s",
    initialPosition: { top: "65%", left: "30%" }
  }
];

const VegetableAnimation = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  const handleImageLoad = (id: number) => {
    setLoadedImages(prev => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });
  };

  useEffect(() => {
    if (loadedImages.size === vegetables.length) {
      setIsLoaded(true);
    }
  }, [loadedImages]);

  // Log to verify animation is working
  useEffect(() => {
    console.log('VegetableAnimation mounted, isLoaded:', isLoaded);
  }, [isLoaded]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {vegetables.map((vegetable) => (
        <div
          key={vegetable.id}
          className={`absolute rounded-full overflow-hidden ${vegetable.size} animate-float ${vegetable.delay} ${
            isLoaded ? 'opacity-70' : 'opacity-0'
          }`}
          style={{
            top: vegetable.initialPosition.top,
            left: vegetable.initialPosition.left,
            animationDuration: vegetable.duration,
            transition: 'opacity 0.6s ease-in',
          }}
        >
          <img
            src={vegetable.image}
            alt="Vegetable"
            className="w-full h-full object-cover rounded-full shadow-md"
            onLoad={() => handleImageLoad(vegetable.id)}
          />
        </div>
      ))}
    </div>
  );
};

export default VegetableAnimation;
