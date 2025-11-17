import { Award, Users, Lightbulb } from 'lucide-react';

export default function Excellence() {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pillars of Excellence
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Excellence is built on solid foundations. We pride ourselves on our core values and commitment to quality education, innovation, and technology, skills, and competencies.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Center of Excellence</h3>
            <p className="text-gray-600">
              Leading research centers focused on innovation and technological advancement in key engineering disciplines.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Student Life</h3>
            <p className="text-gray-600">
              A vibrant campus community with clubs, sports, cultural events, and leadership opportunities for holistic development.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full mb-6">
              <Lightbulb className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Partners</h3>
            <p className="text-gray-600">
              Strong industry partnerships providing internships, research collaboration, and career opportunities for students.
            </p>
          </div>
        </div>

        <div className="aspect-video max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80"
            alt="Excellence"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
