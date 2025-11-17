import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router';

const slides = [
  {
    image: 'https://mocha-cdn.com/019a915a-43ad-79d8-862b-c0b82303a1b2/screenshotresized-sut.edu.eg-.png',
    title: 'Egypt\'s First Polytechnic University',
    subtitle: 'AI-Driven, Hands-On Education for Global Careers',
    highlight: '60% Practical Training'
  },
  {
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80',
    title: 'Industry-Ready B.Tech Programs',
    subtitle: 'Accredited by NAQAAE & Internationally Recognized',
    highlight: '100+ Industry Partners'
  },
  {
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80',
    title: 'Innovation at the Core',
    subtitle: 'State-of-the-Art Labs & Research Centers',
    highlight: 'AI Integration Across All Programs'
  },
  {
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80',
    title: 'Global Career Pathways',
    subtitle: 'International Faculty & Study Abroad Opportunities',
    highlight: '95% Employment Rate'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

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
                <span className="text-teal-200 font-semibold text-sm">{slide.highlight}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
                {slide.title}
              </h1>
              <p className="text-xl md:text-3xl text-white/95 mb-10 font-light">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/admissions" className="inline-block bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-2xl">
                  Apply Now
                </Link>
                <Link to="/contact" className="inline-block bg-white/10 backdrop-blur-md hover:bg-white/20 border-2 border-white/50 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
                  Request Information
                </Link>
                <Link to="/campus-life" className="inline-block bg-white/10 backdrop-blur-md hover:bg-white/20 border-2 border-white/50 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
                  Visit Campus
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