import { ChevronRight, Brain, Zap, Leaf, Palette, Cog } from 'lucide-react';
import { Link } from 'react-router';

const programsOverview = [
  {
    icon: Brain,
    name: 'AI & Computer Engineering',
    description: 'Master AI, machine learning, and software engineering.',
    link: '/academics',
    color: 'from-teal-500 to-teal-600'
  },
  {
    icon: Palette,
    name: 'Art & Design Technology',
    description: 'Blend creativity with design engineering and digital arts.',
    link: '/academics',
    color: 'from-coral-500 to-coral-600'
  },
  {
    icon: Zap,
    name: 'Electrical Engineering',
    description: 'Innovate in power systems, electronics, and control.',
    link: '/academics',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Leaf,
    name: 'Environment & Sustainability',
    description: 'Develop solutions for a greener, sustainable future.',
    link: '/academics',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Cog,
    name: 'Mechanical Engineering & Robotics',
    description: 'Design mechanical systems, robotics, and automation solutions.',
    link: '/academics',
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    icon: Brain, // Reusing Brain for Data Science & Analytics as Database was unused
    name: 'Data Science & Analytics',
    description: 'Transform data into insights using statistics and ML.',
    link: '/academics',
    color: 'from-pink-500 to-pink-600'
  }
];

export default function AcademicProgramsOverview() {
  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-teal-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Academic Programs
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our diverse range of over 19 specialized engineering and technology programs designed for the future, 
            integrating AI-driven learning and extensive practical experience in advanced facilities like IoT labs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {programsOverview.map((program, index) => (
            <Link
              key={index}
              to={program.link}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${program.color}`} />
              <div className="p-8 flex flex-col items-center text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${program.color} rounded-full mb-6 group-hover:scale-110 transition-transform`}>
                  <program.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                  {program.name}
                </h3>
                <p className="text-gray-600 mb-6">{program.description}</p>
                <span className="text-teal-600 font-semibold hover:text-teal-700 flex items-center group-hover:translate-x-2 transition-transform">
                  Learn More
                  <ChevronRight className="w-5 h-5 ml-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/academics" className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            View All Programs
          </Link>
        </div>
      </div>
    </section>
  );
}