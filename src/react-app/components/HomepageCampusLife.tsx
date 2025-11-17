import { Users, BookOpen } from 'lucide-react';
import { Link } from 'react-router';

const studentActivities = [
  '150+ Student Organizations',
  'Cultural Events & Festivals',
  'Leadership Programs',
  'Community Service Projects',
  'International Exchange'
];

const campusFacilities = [
  'Modern Library & Study Spaces',
  'State-of-the-Art Laboratories',
  'Fitness Center & Sports Complex',
  'Student Housing & Dining',
  'Innovation & Technology Centers'
];

export default function HomepageCampusLife() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Campus Life & Student Experience
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover vibrant campus life with modern facilities, diverse activities, 
            and endless opportunities for growth and connection.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80"
              alt="Campus Life"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 to-purple-400 rounded-2xl opacity-20 blur-xl"></div>
          </div>
          
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Student Activities</h3>
            <ul className="space-y-3 mb-8">
              {studentActivities.map((activity, index) => (
                <li key={index} className="flex items-start space-x-3 text-gray-700">
                  <Users className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
            
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Campus Facilities</h3>
            <ul className="space-y-3 mb-8">
              {campusFacilities.map((facility, index) => (
                <li key={index} className="flex items-start space-x-3 text-gray-700">
                  <BookOpen className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                  <span>{facility}</span>
                </li>
              ))}
            </ul>

            <Link to="/campus-life" className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Take a Virtual Tour
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}