import { ChevronRight } from 'lucide-react';

const fields = [
  {
    name: 'Field of Art and Design Technology',
    color: 'from-coral-400 to-coral-500',
    programs: ['Design Engineering', 'Digital Arts', 'Architecture']
  },
  {
    name: 'Field of Artificial Intelligence & Computer Engineering',
    color: 'from-teal-400 to-teal-500',
    programs: ['AI & Machine Learning', 'Software Engineering', 'Data Science']
  },
  {
    name: 'Field of Electrical Engineering Technology',
    color: 'from-blue-400 to-blue-500',
    programs: ['Power Systems', 'Electronics', 'Control Systems']
  },
  {
    name: 'Field of Environment & Sustainability',
    color: 'from-green-400 to-green-500',
    programs: ['Environmental Engineering', 'Sustainable Design', 'Green Technology']
  }
];

export default function FieldsOfStudy() {
  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-teal-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            PTU Fields
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our diverse range of engineering and technology programs designed for the future
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {fields.map((field, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${field.color}`} />
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors">
                  {field.name}
                </h3>
                <ul className="space-y-2 mb-6">
                  {field.programs.map((program, idx) => (
                    <li key={idx} className="flex items-center text-gray-600">
                      <ChevronRight className="w-5 h-5 text-teal-500 mr-2" />
                      {program}
                    </li>
                  ))}
                </ul>
                <button className="text-teal-600 font-semibold hover:text-teal-700 flex items-center group-hover:translate-x-2 transition-transform">
                  Explore Programs
                  <ChevronRight className="w-5 h-5 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
