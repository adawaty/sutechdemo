import { GraduationCap, Clock, Award, Briefcase } from 'lucide-react';

export default function DegreeSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 text-white px-4 py-2 rounded-full mb-4 font-semibold text-sm">
            4-Year B.Tech Programs
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Industry-Ready Bachelor's Degrees
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Earn your B.Tech degree through a unique blend of 60% practical training, 
            AI-powered learning, and real industry projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group border-t-4 border-teal-500">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Accredited B.Tech</h3>
            <p className="text-gray-600">
              NAQAAE accredited degrees recognized internationally for academic excellence
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group border-t-4 border-purple-500">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">60% Practical</h3>
            <p className="text-gray-600">
              Hands-on training through labs, projects, and industry internships
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group border-t-4 border-coral-500">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">AI Integration</h3>
            <p className="text-gray-600">
              Market-leading AI tools embedded across all programs and courses
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group border-t-4 border-blue-500">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Career Ready</h3>
            <p className="text-gray-600">
              95% employment rate with graduates joining top local and global companies
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-900 via-teal-900 to-purple-900 rounded-3xl p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          
          <div className="relative">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">What Makes SUT Different?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-white/90">
                      <strong className="text-white">Industry-Designed Curriculum:</strong> Developed with input from 100+ leading companies, ensuring business-relevant skills.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-white/90">
                      <strong className="text-white">AI-First Approach:</strong> Every student learns to leverage AI tools from day one, enhancing productivity and innovation.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-white/90">
                      <strong className="text-white">Real Projects:</strong> Work on actual industry challenges, not just case studies, gaining invaluable practical experience.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-white/90">
                      <strong className="text-white">International Standards:</strong> Faculty trained globally, curriculum benchmarked internationally for world-class education.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-white/90">
                      <strong className="text-white">Guaranteed Internships:</strong> Every student completes industry internships before graduation, ensuring job readiness.
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <h4 className="text-2xl font-bold mb-6">Program Structure</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-white/20">
                    <span>Year 1: Foundation</span>
                    <span className="text-teal-300 font-semibold">Core Engineering</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-white/20">
                    <span>Year 2: Specialization</span>
                    <span className="text-teal-300 font-semibold">Field Focus + AI</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-white/20">
                    <span>Year 3: Application</span>
                    <span className="text-teal-300 font-semibold">Projects + Internship</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Year 4: Mastery</span>
                    <span className="text-teal-300 font-semibold">Capstone + Career</span>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-white/20">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm">Theoretical Learning</span>
                    <span className="text-sm font-semibold">40%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                    <div className="bg-gradient-to-r from-teal-400 to-teal-300 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm">Practical Training</span>
                    <span className="text-sm font-semibold">60%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-400 to-purple-300 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}