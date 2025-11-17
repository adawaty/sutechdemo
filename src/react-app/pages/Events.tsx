import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Calendar, MapPin, Clock } from 'lucide-react';

const upcomingEvents = [
  {
    title: 'Annual Tech Conference 2025',
    date: 'October 15-17, 2025',
    time: '9:00 AM - 5:00 PM',
    location: 'SUT Convention Center',
    description: 'Join industry leaders for keynotes, workshops, and networking opportunities in the latest technology trends.',
    image: 'https://images.unsplash.com/photo-1531051059500-00157901797f?w=800&q=80'
  },
  {
    title: 'AI & Robotics Workshop',
    date: 'November 5, 2025',
    time: '10:00 AM - 4:00 PM',
    location: 'Innovation Lab 3',
    description: 'Hands-on workshop exploring the fundamentals of AI and robotics, suitable for beginners and enthusiasts.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af367?w=800&q=80'
  },
  {
    title: 'Sustainable Design Seminar',
    date: 'November 20, 2025',
    time: '2:00 PM - 5:00 PM',
    location: 'Auditorium A',
    description: 'A seminar on sustainable design principles and practices in engineering and architecture.',
    image: 'https://images.unsplash.com/photo-1509062522246-f7849677e53d?w=800&q=80'
  }
];

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Events"
        subtitle="Discover upcoming conferences, workshops, and campus activities"
        backgroundImage="https://images.unsplash.com/photo-1511578314322-379afb476865?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay informed about the latest happenings at SUT, including academic conferences, 
              student workshops, cultural festivals, and guest lectures.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 mb-20">
            {upcomingEvents.map((event, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
              >
                <div className="h-60 overflow-hidden">
                  <img 
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <div className="space-y-2 text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5 text-teal-600" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-purple-600" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-coral-600" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <button className="mt-6 bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="#" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              View All Events
            </a>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}