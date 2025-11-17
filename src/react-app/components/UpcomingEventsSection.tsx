import { Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import eventTechImage from '@/react-app/assets/unnamed(605).png'; // New image import
import eventAIWorkshopImage from '@/react-app/assets/unnamed(458).png'; // New image import
import eventSustainableImage from '@/react-app/assets/unnamed(963).png'; // New image import

const events = [
  {
    title: 'Annual Tech Conference 2025',
    date: 'October 15, 2025',
    time: '9:00 AM - 5:00 PM',
    location: 'SUT Convention Center',
    description: 'Join industry leaders for keynotes, workshops, and networking opportunities in the latest technology trends.',
    image: eventTechImage
  },
  {
    title: 'AI & Robotics Workshop',
    date: 'November 5, 2025',
    time: '10:00 AM - 4:00 PM',
    location: 'Innovation Lab 3',
    description: 'Hands-on workshop exploring the fundamentals of AI and robotics.',
    image: eventAIWorkshopImage
  },
  {
    title: 'Sustainable Design Seminar',
    date: 'November 20, 2025',
    time: '2:00 PM - 5:00 PM',
    location: 'Auditorium A',
    description: 'A seminar on sustainable design principles and practices.',
    image: eventSustainableImage
  }
];

export default function UpcomingEventsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Upcoming Events
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover conferences, workshops, and campus activities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {events.map((event, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                <div className="flex items-center space-x-2 text-gray-700 text-sm mb-2">
                  <Calendar className="w-4 h-4 text-teal-600" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700 text-sm">
                  <MapPin className="w-4 h-4 text-purple-600" />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/events" className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            View All Events
          </Link>
        </div>
      </div>
    </section>
  );
}