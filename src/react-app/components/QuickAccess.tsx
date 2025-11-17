import { BookOpen, GraduationCap, Users, Lightbulb, CalendarDays } from 'lucide-react';
import { Link } from 'react-router';

const quickAccessItems = [
  {
    icon: GraduationCap,
    title: 'Academics',
    description: 'Explore our diverse B.Tech programs',
    link: '/academics',
    color: 'from-teal-500 to-teal-600'
  },
  {
    icon: BookOpen,
    title: 'Admissions',
    description: 'Apply now and start your journey',
    link: '/admissions',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Users,
    title: 'Student Life',
    description: 'Discover a vibrant campus community',
    link: '/campus-life',
    color: 'from-coral-500 to-coral-600'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Explore our research and innovation center',
    link: '/innovation',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: CalendarDays,
    title: 'Events',
    description: 'Check out upcoming university events',
    link: '/events',
    color: 'from-green-500 to-green-600'
  }
];

export default function QuickAccess() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Quick Access
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Navigate quickly to key sections of our university
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {quickAccessItems.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className="bg-white rounded-2xl shadow-lg p-6 text-center flex flex-col items-center justify-center hover:shadow-xl transition-all transform hover:-translate-y-1 group"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${item.color} rounded-full mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}