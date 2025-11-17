import { Building2, Globe, Handshake } from 'lucide-react';
import { Link } from 'react-router';
import partnerLogo1 from '@/react-app/assets/unnamed(097).png'; // New image import
import partnerLogo2 from '@/react-app/assets/unnamed(402).png'; // New image import
import partnerLogo3 from '@/react-app/assets/unnamed(875).png'; // New image import
import featuredStory1Image from '@/react-app/assets/unnamed(875).png'; // New image import
import featuredStory2Image from '@/react-app/assets/unnamed(097).png'; // New image import

const partnerLogos = [
  partnerLogo1, // TechCorp Global
  partnerLogo2, // InnovateAI
  partnerLogo3, // GreenEnergy Solutions
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&q=80', // DataDynamics (keeping placeholder)
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=100&q=80', // RoboTech Industries (keeping placeholder)
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100&q=80', // CloudSystems Inc (keeping placeholder)
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=100&q=80', // Generic Partner 1 (keeping placeholder)
  'https://images.unsplash.com/photo-1504384308090-c894fd24153e?w=100&q=80', // Generic Partner 2 (keeping placeholder)
];

const featuredStories = [
  {
    title: 'Tech Innovation Alliance',
    description: 'Collaborating with leading technology companies to drive digital transformation and create innovative solutions for the future.',
    image: featuredStory1Image
  },
  {
    title: 'Global Market Expansion',
    description: 'Strategic partnerships enabling seamless entry into new markets and establishing strong international presence worldwide.',
    image: featuredStory2Image
  }
];

export default function StrategicPartnershipsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Strategic Partnerships
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our collaborative ecosystem of industry-leading partners driving innovation and growth together.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 mb-16">
          {partnerLogos.map((logo, index) => (
            <img 
              key={index}
              src={logo} 
              alt={`Partner Logo ${index + 1}`} 
              className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
            />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {featuredStories.map((story, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{story.title}</h3>
                <p className="text-gray-600">{story.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center mb-12">
          <div>
            <Building2 className="w-12 h-12 text-teal-600 mx-auto mb-4" />
            <div className="text-4xl font-bold text-gray-900 mb-2">100+</div>
            <p className="text-gray-600">Active Partners</p>
          </div>
          <div>
            <Globe className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <div className="text-4xl font-bold text-gray-900 mb-2">30+</div>
            <p className="text-gray-600">Countries</p>
          </div>
          <div>
            <Handshake className="w-12 h-12 text-coral-600 mx-auto mb-4" />
            <div className="text-4xl font-bold text-gray-900 mb-2">200+</div>
            <p className="text-gray-600">Collaborations</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link to="/partners" className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            Partner With Us
          </Link>
        </div>
      </div>
    </section>
  );
}