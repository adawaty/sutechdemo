import { Play } from 'lucide-react';
import campusImage from '@/react-app/assets/unnamed(854).png'; // New image import

export default function Campus() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Campus
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Our state-of-the-art 150-acre campus serves as the perfect environment for academic excellence and personal growth. Equipped with modern laboratories, innovation centers, and collaborative spaces, we provide students with everything they need to excel.
            </p>
            <p className="text-gray-600 mb-8">
              From advanced research facilities to comfortable dormitories, our campus infrastructure supports a vibrant learning community where students can pursue their academic goals while enjoying a rich campus life filled with cultural, sports, and social activities.
            </p>
            <a href="/campus-life" className="inline-block bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Explore Campus Life
            </a>
          </div>

          <div className="relative group">
            <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={campusImage}
                alt="Campus"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="bg-white/90 hover:bg-white p-6 rounded-full shadow-lg transition-all transform group-hover:scale-110">
                  <Play className="w-8 h-8 text-teal-600 fill-teal-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}