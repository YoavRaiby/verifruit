
import { useEffect, useState } from 'react';

type Fruit = {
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

const fruits: Fruit[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=150&q=80",
    size: "w-12 h-12 md:w-16 md:h-16",
    delay: "animation-delay-100",
    duration: "6s",
    initialPosition: { top: "5%", left: "20%" }
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=150&q=80",
    size: "w-10 h-10 md:w-14 md:h-14",
    delay: "animation-delay-200",
    duration: "7s",
    initialPosition: { top: "15%", left: "65%" }
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1584559582128-b8be739912e0?auto=format&fit=crop&w=150&q=80",
    size: "w-14 h-14 md:w-20 md:h-20",
    delay: "animation-delay-300",
    duration: "8s",
    initialPosition: { top: "40%", left: "15%" }
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=150&q=80",
    size: "w-12 h-12 md:w-16 md:h-16",
    delay: "animation-delay-400",
    duration: "9s",
    initialPosition: { top: "30%", left: "75%" }
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=150&q=80",
    size: "w-10 h-10 md:w-18 md:h-18",
    delay: "animation-delay-500",
    duration: "7.5s",
    initialPosition: { top: "60%", left: "25%" }
  }
];

const FruitAnimation = () => {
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
    if (loadedImages.size === fruits.length) {
      setIsLoaded(true);
    }
  }, [loadedImages]);

  // Log to verify animation is working
  useEffect(() => {
    console.log('FruitAnimation mounted, isLoaded:', isLoaded);
  }, [isLoaded]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {fruits.map((fruit) => (
        <div
          key={fruit.id}
          className={`absolute rounded-full overflow-hidden ${fruit.size} animate-float ${fruit.delay} ${
            isLoaded ? 'opacity-70' : 'opacity-0'
          }`}
          style={{
            top: fruit.initialPosition.top,
            left: fruit.initialPosition.left,
            animationDuration: fruit.duration,
            transition: 'opacity 0.6s ease-in',
          }}
        >
          <img
            src={fruit.image}
            alt="Fruit"
            className="w-full h-full object-cover rounded-full shadow-md"
            onLoad={() => handleImageLoad(fruit.id)}
          />
        </div>
      ))}
    </div>
  );
};

export default FruitAnimation;
