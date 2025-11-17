import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next'; // Import useTranslation
import heroSlide1 from '@/react-app/assets/unnamed(995).png'; // New image import
import heroSlide2 from '@/react-app/assets/unnamed(854).png'; // New image import
import heroSlide3 from '@/react-app/assets/unnamed(286).png'; // New image import
import heroSlide4 from '@/react-app/assets/unnamed(014).png'; // New image import

const slides = [
  {
    image: heroSlide1,
    translationKey: 'hero.slide1'
  },
  {
    image: heroSlide2,
    translationKey: 'hero.slide2'
  },
  {
    image: heroSlide3,
    translationKey: 'hero.slide3'
  },
  {
    image: heroSlide4,
    translationKey: 'hero.slide4'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useTranslation(); // Initialize useTranslation

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-screen w-full overflow-hidden mt-16">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 via-teal-900/80 to-purple-900/70" />
          </div>
          
          <div className="relative h-full flex items-center justify-center text-center px-4">
            <div className="max-w-5xl">
              <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2 rounded-full mb-6 animate-fade-in">
                <span className="text-teal-200 font-semibold text-sm">{t('hero.highlight')}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
                {t('hero.title')}
              </h1>
              <p className="text-xl md:text-3xl text-white/95 mb-10 font-light">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/admissions" className="inline-block bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-2xl">
                  {t('hero.apply_now')}
                </Link>
                <Link to="/contact" className="inline-block bg-white/10 backdrop-blur-md hover:bg-white/20 border-2 border-white/50 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
                  {t('hero.request_information')}
                </Link>
                <Link to="/campus-life" className="inline-block bg-white/10 backdrop-blur-md hover:bg-white/20 border-2 border-white/50 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
                  {t('hero.visit_campus')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 p-3 rounded-full transition-all"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 p-3 rounded-full transition-all"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-white w-12' : 'bg-white/40 w-3 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}