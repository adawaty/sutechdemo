import { Award, Globe, Users, TrendingUp } from 'lucide-react';

const achievements = [
  {
    icon: Users,
    value: '15,000+',
    label: 'Active Students',
    color: 'from-teal-500 to-teal-600'
  },
  {
    icon: Award,
    value: '50+',
    label: 'Academic Programs',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Globe,
    value: 'Top 100',
    label: 'Global University Ranking',
    color: 'from-coral-500 to-coral-600'
  },
  {
    icon: TrendingUp,
    value: '95%',
    label: 'Employment Rate',
    color: 'from-blue-500 to-blue-600'
  }
];

export default function AchievementsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-600 via-purple-600 to-coral-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            University Achievements & Recognition
          </h2>
          <p className="text-xl text-white/90">
            Celebrating our milestones in education, innovation, and student success.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((item, index) => (
            <div 
              key={index}
              className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4`}>
                <item.icon className="w-8 h-8" />
              </div>
              <div className="text-5xl font-bold mb-2">{item.value}</div>
              <p className="text-lg text-white/90">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}