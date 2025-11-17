import { Lightbulb, Rocket, Users, Award } from 'lucide-react';
import { Link } from 'react-router';
import innovationImage from '@/react-app/assets/unnamed(875).png'; // New image import

export default function InnovationCenterSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-teal-900 to-purple-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzAgMS4xLS45IDItMiAycy0yLS45LTItMiAuOS0yIDItMiAyIC45IDIgMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full mb-6">
              <Lightbulb className="w-5 h-5 text-teal-300" />
              <span className="font-semibold">IIEC - Innovation, Incubation & Entrepreneurship Center</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Empowering the Next Generation of Entrepreneurs
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Our Innovation Center provides comprehensive startup support, expert mentorship, 
              and cutting-edge innovation programs to transform ideas into reality.
            </p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start space-x-3">
                <Rocket className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                <span className="text-white/90">Startup Incubation Programs & Seed Funding</span>
              </li>
              <li className="flex items-start space-x-3">
                <Users className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                <span className="text-white/90">Expert Mentorship & Guidance from Industry Leaders</span>
              </li>
              <li className="flex items-start space-x-3">
                <Award className="w-6 h-6 text-coral-400 flex-shrink-0 mt-1" />
                <span className="text-white/90">Technology Transfer Services & Innovation Workshops</span>
              </li>
            </ul>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 mb-8">
              <h3 className="text-xl font-bold mb-4">Success Stories</h3>
              <div className="grid grid-cols-3 text-center">
                <div>
                  <div className="text-3xl font-bold text-teal-300">150+</div>
                  <p className="text-sm text-white/80">Startups Launched</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-300">500+</div>
                  <p className="text-sm text-white/80">Jobs Created</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-coral-300">$50M+</div>
                  <p className="text-sm text-white/80">Funding Raised</p>
                </div>
              </div>
            </div>

            <Link to="/innovation" className="inline-block bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Join Innovation Programs
            </Link>
          </div>

          <div className="relative">
            <img 
              src={innovationImage}
              alt="Innovation Center"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 to-purple-400 rounded-2xl opacity-20 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}