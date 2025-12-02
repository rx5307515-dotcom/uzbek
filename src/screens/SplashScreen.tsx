import { useEffect, useState } from 'react';
import { ChefHat } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
      setTimeout(onComplete, 500);
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-700 flex items-center justify-center overflow-hidden">
      <div className={`text-center transform transition-all duration-500 ${
        isAnimating ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
      }`}>
        <div className="mb-6 inline-block">
          <ChefHat size={80} className="text-white animate-bounce" />
        </div>
        <h1 className="text-5xl font-bold text-white mb-4">TEZKOR</h1>
        <p className="text-xl text-orange-100">Tez yetkazib berish</p>
      </div>
    </div>
  );
}
