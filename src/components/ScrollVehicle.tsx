import { useEffect, useState } from 'react';

export default function ScrollVehicle() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          
          if (currentScrollY > lastScrollY) {
            setDirection(1);
          } else if (currentScrollY < lastScrollY) {
            setDirection(-1);
          }
          lastScrollY = currentScrollY;

          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          let percent = 0;
          if (maxScroll > 0) {
             percent = currentScrollY / maxScroll;
          }
          
          setScrollPercent(Math.max(0, Math.min(1, percent)));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial triggers for proper layout calculations
    handleScroll();
    setTimeout(handleScroll, 100);
    setTimeout(handleScroll, 500);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Map 0 -> 1 to 5vw -> 90vw seamlessly
  const leftPosition = 5 + (scrollPercent * 85);

  return (
    <div className="fixed bottom-0 left-0 w-full h-24 z-50 pointer-events-none overflow-hidden">
      
      {/* Animated Van Container */}
      <div 
        className="absolute bottom-[24px] transition-all duration-300 ease-out will-change-transform w-16 h-8"
        // 2rem is half the width (32px), perfectly centering the chassis position 
        style={{ left: `calc(${leftPosition}% - 2rem)` }}
      >
        <div className="w-full h-full relative" style={{ transform: `scaleX(${direction})` }}>
            {/* Minimalist Futuristic Van SVG */}
            <svg viewBox="0 0 64 32" className="w-full h-full drop-shadow-md" fill="none">
                {/* Shadow under van */}
                <ellipse cx="32" cy="27" rx="18" ry="2" fill="rgba(0,0,0,0.1)" />
                
                {/* Main Body */}
                <path d="M4 10C4 6.68629 6.68629 4 10 4H38L48 12H58C60.2091 12 62 13.7909 62 16V24C62 25.1046 61.1046 26 60 26H56C55.228 26 54.4988 25.4851 54.1207 24.6946C53.3072 22.993 51.5233 22 49.5 22C47.4767 22 45.6928 22.993 44.8793 24.6946C44.5012 25.4851 43.772 26 43 26H22C21.228 26 20.4988 25.4851 20.1207 24.6946C19.3072 22.993 17.5233 22 15.5 22C13.4767 22 11.6928 22.993 10.8793 24.6946C10.5012 25.4851 9.77202 26 9 26H4C2.89543 26 2 25.1046 2 24V12C2 10.8954 2.89543 10 4 10Z" fill="#0f172a"/>
                
                {/* Windshield */}
                <path d="M39 5H44L52 13H39V5Z" fill="#bae6fd" fillOpacity="0.2"/>
                
                {/* Side window */}
                <path d="M41 6H43.5L49.5 12H41V6Z" fill="#e0f2fe" fillOpacity="0.3"/>
                
                {/* Electric / Futuristic accent strip */}
                <path d="M2 17H62" stroke="url(#zg-gradient)" strokeWidth="1.5"/>
                
                {/* Wheels */}
                {/* Back Wheel */}
                <circle cx="15.5" cy="26" r="4" fill="#0f172a"/>
                <circle cx="15.5" cy="26" r="3" fill="#10b981"/>
                <circle cx="15.5" cy="26" r="1.5" fill="#f8fafc"/>
                
                {/* Front Wheel */}
                <circle cx="49.5" cy="26" r="4" fill="#0f172a"/>
                <circle cx="49.5" cy="26" r="3" fill="#10b981"/>
                <circle cx="49.5" cy="26" r="1.5" fill="#f8fafc"/>
                
                <defs>
                    <linearGradient id="zg-gradient" x1="0" y1="17" x2="64" y2="17" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#2563eb"/>
                        <stop offset="1" stopColor="#10b981"/>
                    </linearGradient>
                </defs>
            </svg>
            
            {/* ZG Logo text */}
            <div 
                className="absolute flex items-center justify-center font-bold text-[8px] text-white/90"
                style={{ 
                    top: '5px', 
                    left: '12px',
                    // Inverse scale to keep text readable when the van flips direction
                    transform: `scaleX(${direction})` 
                }}
            >
                ZG
            </div>
        </div>
      </div>
      
      {/* Road Line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent absolute bottom-[24px] opacity-80"></div>
    </div>
  );
}
