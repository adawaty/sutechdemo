import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Lightbulb, Rocket, Users, Award } from 'lucide-react';

export default function InnovationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Innovation Center"
        subtitle="Fostering entrepreneurship and groundbreaking ideas"
        backgroundImage="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Empowering Future Innovators</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our Innovation Center is a dynamic hub for students and faculty to transform ideas into impactful startups and solutions. We provide resources, mentorship, and a collaborative environment to nurture entrepreneurial talent.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-4">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Startup Incubation</h3>
              <p className="text-gray-600">Comprehensive support for launching new ventures</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-4">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Mentorship & Guidance</h3>
              <p className="text-gray-600">Expert advice from industry leaders and entrepreneurs</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Collaborative Labs</h3>
              <p className="text-gray-600">State-of-the-art facilities for prototyping and development</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Funding Opportunities</h3>
              <p className="text-gray-600">Access to seed funding and investor networks</p>
            </div>
          </div>

          <div className="text-center">
            <a href="/contact" className="bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Join Our Innovation Programs
            </a>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}