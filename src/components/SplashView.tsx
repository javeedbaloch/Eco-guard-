import { useEffect, useState } from 'react';
import { Shield, Leaf } from 'lucide-react';

interface SplashViewProps {
  onComplete: () => void;
}

export default function SplashView({ onComplete }: SplashViewProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500; // 2.5 seconds
    const intervalTime = 50;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 300); // Small pause at 100%
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="relative w-full h-screen bg-[#001711] flex flex-col items-center justify-center overflow-hidden font-sans">
      {/* Dynamic Animated Organic Background (Forest/Emerald Vibe) */}
      <div className="absolute inset-0 bg-radial-gradient from-[#023c2a] via-[#001c13] to-[#000e09] opacity-90" />
      
      {/* Aurora Ambient Glow Lights */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#005f43] rounded-full filter blur-3xl opacity-20 animate-pulse duration-4000" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#004d3d] rounded-full filter blur-3xl opacity-25 animate-pulse duration-3000" />

      {/* Main Content Canvas */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        
        {/* Logo Section */}
        <div className="mb-10 animate-fade-in">
          <div className="relative w-28 h-24 md:w-32 md:h-28 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl border border-white/20">
            <Shield className="text-white w-14 h-14 md:w-16 md:h-16 stroke-[1.2]" />
            <Leaf className="text-[#95d3ba] absolute w-6 h-6 md:w-8 md:h-8 fill-current -mt-1" />
          </div>
        </div>

        {/* Typography Section */}
        <div className="max-w-md">
          <h1 className="text-white text-5xl md:text-6xl font-extrabold tracking-tight mb-3 drop-shadow-md">
            Eco Guard
          </h1>
          <p className="text-white/80 font-light text-base md:text-lg tracking-wide max-w-sm mx-auto leading-relaxed">
            Protecting Biodiversity for a Sustainable Future
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mt-24 flex flex-col items-center gap-3">
          <div className="w-36 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.25em] select-none">
            Initializing Systems
          </span>
        </div>

      </div>
    </div>
  );
}
