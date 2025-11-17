import { useEffect, useState } from 'react';

interface UniversityPreloaderProps {
  onLoaded: () => void;
}

export default function UniversityPreloader({ onLoaded }: UniversityPreloaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimatingOut(true);
      // Allow time for fade-out animation before unmounting
      const fadeOutTimer = setTimeout(() => {
        setIsVisible(false);
        onLoaded();
      }, 1000); // Matches fade-out duration
      return () => clearTimeout(fadeOutTimer);
    }, 2500); // Display preloader for 2.5 seconds

    return () => clearTimeout(timer);
  }, [onLoaded]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-purple-900 via-teal-900 to-purple-900 transition-opacity duration-1000 ${isAnimatingOut ? 'opacity-0' : 'opacity-100'}`}>
      <div className="relative flex flex-col items-center">
        <img
          src="https://mocha-cdn.com/019a915a-43ad-79d8-862b-c0b82303a1b2/1757256716856-Asset-4-01-(2)-(1).png"
          alt="SUT Logo"
          className="h-24 w-auto animate-pulse-slow"
        />
        <h1 className="mt-6 text-4xl md:text-5xl font-bold text-white opacity-0 animate-fade-in-delay">
          Elsewedy University of Technology
        </h1>
        <p className="mt-2 text-lg md:text-xl text-teal-300 opacity-0 animate-fade-in-delay-2">
          Innovate. Educate. Lead.
        </p>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.8;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s infinite ease-in-out;
        }

        @keyframes fade-in-delay {
          0% { opacity: 0; transform: translateY(20px); }
          50% { opacity: 0; transform: translateY(20px); } /* Delay start */
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-delay {
          animation: fade-in-delay 1.5s ease-out forwards;
          animation-delay: 0.5s;
        }

        @keyframes fade-in-delay-2 {
          0% { opacity: 0; transform: translateY(20px); }
          60% { opacity: 0; transform: translateY(20px); } /* Longer delay start */
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-delay-2 {
          animation: fade-in-delay-2 1.5s ease-out forwards;
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}