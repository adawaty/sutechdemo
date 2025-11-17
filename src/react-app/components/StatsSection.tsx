import { TrendingUp, Users, Globe, Award } from 'lucide-react';

export default function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-600 via-purple-600 to-coral-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">PTU at a Glance</h2>
          <p className="text-xl text-white/90">Leading the way in polytechnic technology education</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <Users className="w-8 h-8" />
            </div>
            <div className="text-5xl font-bold mb-2">5,000+</div>
            <p className="text-lg text-white/90">Students Enrolled</p>
          </div>
          
          <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <Award className="w-8 h-8" />
            </div>
            <div className="text-5xl font-bold mb-2">300+</div>
            <p className="text-lg text-white/90">Expert Faculty</p>
          </div>
          
          <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <Globe className="w-8 h-8" />
            </div>
            <div className="text-5xl font-bold mb-2">80+</div>
            <p className="text-lg text-white/90">Global Partners</p>
          </div>
          
          <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div className="text-5xl font-bold mb-2">95%</div>
            <p className="text-lg text-white/90">Placement Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
