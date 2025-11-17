import { Link } from 'react-router';
import newsAIImage from '@/react-app/assets/unnamed(402).png'; // New image import
import newsPartnershipImage from '@/react-app/assets/unnamed(875).png'; // New image import
import newsResearchImage from '@/react-app/assets/unnamed(963).png'; // New image import

const newsItems = [
  {
    date: 'March 15, 2025',
    title: 'SUT Launches New AI-Driven Programs',
    description: 'Elsewedy University of Technology unveils cutting-edge educational programs in Artificial Intelligence and Data Science.',
    image: newsAIImage,
    link: '#'
  },
  {
    date: 'March 12, 2025',
    title: 'Strategic Partnership with Global Tech Leader',
    description: 'SUT announces a new collaboration with TechCorp Global for student internships and joint research projects.',
    image: newsPartnershipImage,
    link: '#'
  },
  {
    date: 'March 10, 2025',
    title: 'Research Grant Awarded for Sustainable Energy',
    description: 'Our Sustainable Energy Laboratory receives a significant grant to develop innovative renewable energy solutions.',
    image: newsResearchImage,
    link: '#'
  }
];

export default function NewsAnnouncementsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Latest News & Announcements
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Stay up-to-date with the latest news, breakthroughs, and events at SUT.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {newsItems.map((item, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <Link to={item.link} className="text-teal-600 font-semibold hover:text-teal-700 transition-colors">
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/events" className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            View All News
          </Link>
        </div>
      </div>
    </section>
  );
}