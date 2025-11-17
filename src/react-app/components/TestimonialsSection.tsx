import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import testimonialAhmedImage from '@/react-app/assets/unnamed(565).png'; // New image import

const testimonials = [
  {
    quote: "SUT's hands-on approach and AI integration prepared me perfectly for my career. I felt ready to contribute from day one!",
    author: 'Ahmed Zaki',
    title: 'Software Engineer, TechCorp Global',
    image: testimonialAhmedImage // Using new image
  },
  {
    quote: "The faculty at SUT are truly exceptional. Their industry experience and dedication to student success are unmatched.",
    author: 'Laila Hassan',
    title: 'Data Scientist, InnovateAI',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' // Keeping existing
  },
  {
    quote: "The Innovation Center helped me launch my startup. The mentorship and resources were invaluable.",
    author: 'Omar Sharif',
    title: 'Founder, GreenTech Solutions',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80' // Keeping existing
  },
  {
    quote: "Campus life at SUT is vibrant and inclusive. I made lifelong friends and developed leadership skills through various clubs.",
    author: 'Nour El-Sherif',
    title: 'Environmental Engineer',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&q=80' // Keeping existing
  }
];

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Student & Alumni Testimonials
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear directly from our students and alumni about their transformative experiences at SUT.
          </p>
        </div>

        <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          <Quote className="w-12 h-12 text-teal-500 mx-auto mb-6 opacity-70" />
          <p className="text-xl md:text-2xl text-gray-700 italic mb-8 leading-relaxed">
            "{testimonials[currentTestimonial].quote}"
          </p>
          <div className="flex items-center justify-center space-x-4">
            <img 
              src={testimonials[currentTestimonial].image} 
              alt={testimonials[currentTestimonial].author}
              className="w-16 h-16 rounded-full object-cover border-2 border-teal-500"
            />
            <div>
              <p className="font-bold text-gray-900 text-lg">{testimonials[currentTestimonial].author}</p>
              <p className="text-gray-600 text-sm">{testimonials[currentTestimonial].title}</p>
            </div>
          </div>

          <div className="absolute inset-y-0 left-0 flex items-center">
            <button
              onClick={prevTestimonial}
              className="bg-white/80 hover:bg-white p-3 rounded-full shadow-md ml-4 transition-all"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center">
            <button
              onClick={nextTestimonial}
              className="bg-white/80 hover:bg-white p-3 rounded-full shadow-md mr-4 transition-all"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentTestimonial ? 'bg-teal-600 w-8' : 'bg-gray-300 w-2 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}