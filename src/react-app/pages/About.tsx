import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Link } from 'react-router';
import { Award, Globe, Lightbulb, Cpu, Zap, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="About SUT"
        subtitle="Egypt's pioneering polytechnic university: Innovate. Educate. Lead."
        backgroundImage="https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 text-white px-4 py-2 rounded-full mb-4 font-semibold text-sm">
                Egypt's First Polytechnic University
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Who We Are: Bridging Education and Industry</h2>
              <p className="text-lg text-gray-600 mb-6">
                Elsewedy University of Technology (SUT) is Egypt’s pioneering polytechnic university, offering a global-standard education that uniquely blends rigorous theory with unmatched practical experience. Established to transform higher education, SUT introduced the "B.Tech" degree, preparing graduates for successful global careers through business-relevant, hands-on, and AI-driven learning.
              </p>
              <p className="text-gray-600 mb-6">
                Accredited by NAQAAE and recognized internationally, our 4-year B.Tech programs integrate 60% practical training, cutting-edge AI tools, and real-world industry projects. Our growth is marked by strategic tie-ups with globally reputed institutions like Amity University, Dubai, ensuring our curriculum is aligned with international standards and industry demands.
              </p>
              <Link 
                to="/leadership"
                className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg"
              >
                Meet Our Leadership
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 to-purple-400 rounded-2xl opacity-20 blur-xl"></div>
              <img 
                src="https://mocha-cdn.com/019a915a-43ad-79d8-862b-c0b82303a1b2/screenshotresized-sut.edu.eg-.png"
                alt="SUT Campus"
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Vision & Mission</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600">
                  To empower graduates with practical AI-driven skills, innovation mindsets, and business acumen, 
                  ensuring seamless entry into both regional and international workforce and leading Egypt's technological future.
                </p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600">
                  To transform Egypt's higher education landscape by delivering polytechnic programs 
                  that combine rigorous academics with extensive practical experience, AI integration, 
                  and strong industry connections—producing graduates who are immediately ready to 
                  contribute to Egypt's and the world's technological advancement.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">AI-Driven Learning</h3>
                <p className="text-gray-600">
                  Market-leading adoption of AI tools across all programs, preparing students for 
                  the technology-driven future of work and enhancing productivity.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Hands-On Experience</h3>
                <p className="text-gray-600">
                  60% practical training through industry projects, internships, and state-of-the-art 
                  labs with real-world applications, ensuring immediate job readiness.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Industry Alignment</h3>
                <p className="text-gray-600">
                  100+ partnerships with leading companies ensuring our curriculum meets current 
                  and future industry demands, providing unparalleled career opportunities.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-8 rounded-2xl shadow-lg text-white">
              <Award className="w-12 h-12 mb-4 opacity-90" />
              <h3 className="text-2xl font-bold mb-4">Accredited Excellence</h3>
              <p className="text-teal-50">
                Fully accredited by NAQAAE with international recognition, ensuring our degrees 
                are valued worldwide and provide a strong foundation for global careers.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-8 rounded-2xl shadow-lg text-white">
              <Globe className="w-12 h-12 mb-4 opacity-90" />
              <h3 className="text-2xl font-bold mb-4">Global Perspective</h3>
              <p className="text-purple-50">
                International faculty, study abroad programs, and global partnerships preparing 
                students for worldwide careers and fostering a diverse learning environment.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-coral-500 to-coral-600 p-8 rounded-2xl shadow-lg text-white">
              <Lightbulb className="w-12 h-12 mb-4 opacity-90" />
              <h3 className="text-2xl font-bold mb-4">Innovation Hub</h3>
              <p className="text-coral-50">
                Dedicated innovation centers where students transform ideas into market-ready 
                solutions and startups, supported by mentorship and resources.
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-900 via-purple-900 to-teal-900 rounded-3xl p-12 mb-20 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative">
              <h2 className="text-4xl font-bold mb-8 text-center">SUT By Numbers</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center backdrop-blur-sm bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="text-5xl font-bold text-teal-400 mb-2">5,000+</div>
                  <p className="text-white/90 font-semibold">Students Enrolled</p>
                </div>
                <div className="text-center backdrop-blur-sm bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="text-5xl font-bold text-purple-400 mb-2">100+</div>
                  <p className="text-white/90 font-semibold">Industry Partners</p>
                </div>
                <div className="text-center backdrop-blur-sm bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="text-5xl font-bold text-coral-400 mb-2">60%</div>
                  <p className="text-white/90 font-semibold">Practical Training</p>
                </div>
                <div className="text-center backdrop-blur-sm bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="text-5xl font-bold text-blue-400 mb-2">95%</div>
                  <p className="text-white/90 font-semibold">Employment Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gradient-to-br from-teal-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Why Choose SUT Programs?</h2>
          <p className="text-xl mb-8 opacity-90">
            Compared to other private universities in Egypt, SUT uniquely positions itself as Egypt's first polytechnic university. We emphasize a hands-on, industry-driven education model combining practical training with theoretical studies, underpinned by partnerships with major industrial players. Graduates are equipped to enter the job market immediately, benefiting from extensive part-time or freelance work opportunities during their studies. With more than 19 specialized programs, advanced facilities like IoT labs, and an educational model aligned with global standards, SUT provides a distinctive edge in employability and technical skill development, surpassing many traditional private universities in Egypt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Apply Now
            </Link>
            <Link to="/academics" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white/50 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
              View Programs
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}