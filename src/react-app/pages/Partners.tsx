import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Building2, Globe, Handshake, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';
// import partnersHeaderBg from '@/react-app/assets/unnamed(875).png'; // Removed unused import
import partnerLogoCapgemini from '@/react-app/assets/unnamed(402).png'; // New image import
import partnerLogoExxonMobil from '@/react-app/assets/unnamed(458).png'; // New image import
import partnerLogoAfreximbank from '@/react-app/assets/unnamed(097).png'; // New image import
import partnerLogoIARS from '@/react-app/assets/unnamed(963).png'; // New image import


const industryPartners = [
  {
    name: 'Capgemini Egypt',
    logo: partnerLogoCapgemini, // Using new image
    description: 'Strategic partner focusing on practical training and technology workshops.',
    partnership: 'Practical Training & Workshops'
  },
  {
    name: 'ExxonMobil Egypt',
    logo: partnerLogoExxonMobil, // Using new image
    description: 'Collaborating on state-of-the-art labs and internship programs.',
    partnership: 'Lab Sponsorship & Internships'
  },
  {
    name: 'Afreximbank',
    logo: partnerLogoAfreximbank, // Using new image
    description: 'Partnership targeting skills for intra-African trade and sustainable development goals.',
    partnership: 'Sustainable Development Initiatives'
  },
  {
    name: 'International Academy for Research and Advanced Studies (IARS)',
    logo: partnerLogoIARS, // Using new image
    description: 'Collaboration to enhance research and advanced studies.',
    partnership: 'Research & Advanced Studies'
  },
  {
    name: 'TechCorp Global',
    logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&q=80', // Keeping placeholder
    description: 'Leading technology company providing internships and research collaboration',
    partnership: 'Research & Internships'
  },
  {
    name: 'InnovateAI',
    logo: 'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?w=400&q=80', // Keeping placeholder
    description: 'AI solutions provider offering joint development programs',
    partnership: 'Joint Research'
  },
  {
    name: 'GreenEnergy Solutions',
    logo: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&q=80', // Keeping placeholder
    description: 'Renewable energy leader supporting sustainability research',
    partnership: 'Sustainability Projects'
  },
  {
    name: 'DataDynamics',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80', // Keeping placeholder
    description: 'Data analytics firm providing student training programs',
    partnership: 'Training & Development'
  },
  {
    name: 'RoboTech Industries',
    logo: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&q=80', // Keeping placeholder
    description: 'Robotics manufacturer offering hands-on project opportunities',
    partnership: 'Capstone Projects'
  },
  {
    name: 'CloudSystems Inc',
    logo: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80', // Keeping placeholder
    description: 'Cloud infrastructure provider supporting digital transformation',
    partnership: 'Infrastructure Support'
  }
];

const academicPartners = [
  {
    name: 'Amity University, Dubai',
    country: 'UAE',
    programs: 'Internationally aligned curriculum, expanded educational opportunities, collaborative programs, student exchange'
  },
  {
    name: 'Massachusetts Institute of Technology',
    country: 'United States',
    programs: 'Student Exchange, Research Collaboration'
  },
  {
    name: 'ETH Zurich',
    country: 'Switzerland',
    programs: 'Joint Degrees, Faculty Exchange'
  },
  {
    name: 'Imperial College London',
    country: 'United Kingdom',
    programs: 'Research Partnerships, Summer Programs'
  },
  {
    name: 'National University of Singapore',
    country: 'Singapore',
    programs: 'Dual Degrees, Joint Research Centers'
  },
  {
    name: 'Technical University of Munich',
    country: 'Germany',
    programs: 'Engineering Programs, Industry Collaboration'
  },
  {
    name: 'University of Toronto',
    country: 'Canada',
    programs: 'AI Research, Student Mobility'
  }
];

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Partnerships"
        subtitle="Collaborating with industry and academia to drive innovation and global impact"
        pageType="partners" // Added pageType prop
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-4">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">50+</h3>
              <p className="text-gray-600">Industry Partners</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">30+</h3>
              <p className="text-gray-600">Global Universities</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full mb-4">
                <Handshake className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">200+</h3>
              <p className="text-gray-600">Active Collaborations</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">$15M+</h3>
              <p className="text-gray-600">Joint Projects Value</p>
            </div>
          </div>
          
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Industry Partners</h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              We collaborate with leading companies like Capgemini Egypt, ExxonMobil Egypt, Afreximbank, and IARS 
              to provide students with practical training, cutting-edge research, and real-world experience 
              aligned with modern industry demands.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industryPartners.map((partner, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={partner.logo}
                      alt={partner.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{partner.name}</h3>
                    <p className="text-gray-600 mb-4">{partner.description}</p>
                    <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1 rounded-full text-sm font-semibold">
                      {partner.partnership}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Academic Partners</h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              Our global network of university partnerships, notably with Amity University, Dubai, 
              enables student exchange, joint research, and collaborative degree programs, ensuring 
              internationally aligned curriculum and expanded educational opportunities.
            </p>
            
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-teal-600 to-purple-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">University</th>
                    <th className="px-6 py-4 text-left font-semibold">Country</th>
                    <th className="px-6 py-4 text-left font-semibold">Collaboration Programs</th>
                  </tr>
                </thead>
                <tbody>
                  {academicPartners.map((partner, index) => (
                    <tr 
                      key={index}
                      className="border-b border-gray-200 hover:bg-teal-50 transition-colors"
                    >
                      <td className="px-6 py-4 font-semibold text-gray-900">{partner.name}</td>
                      <td className="px-6 py-4 text-gray-600">{partner.country}</td>
                      <td className="px-6 py-4 text-gray-600">{partner.programs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gradient-to-br from-teal-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Become a Partner</h2>
          <p className="text-xl mb-8 opacity-90">
            Interested in partnering with SUT? We welcome collaboration opportunities 
            with industry leaders and academic institutions worldwide to drive innovation and growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Industry Partnerships
            </Link>
            <Link to="/contact" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105">
              Academic Collaborations
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}