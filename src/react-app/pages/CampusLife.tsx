import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Users, Trophy, Music, Heart, BookOpen, Coffee, Activity } from 'lucide-react';
import { Link } from 'react-router';
import campusLifeEventsImage from '@/react-app/assets/unnamed(563).png'; // Existing image import for events

// New image imports for facilities
import libraryImage from '@/react-app/assets/unnamed(507).png'; // Suitable for library/study area
import sportsComplexImage from '@/react-app/assets/unnamed(095).png'; // Suitable for sports/student activity
import studentCenterImage from '@/react-app/assets/unnamed(097).png'; // Suitable for student gathering/collaboration
import healthWellnessImage from '@/react-app/assets/unnamed(565).png'; // Suitable for individual focus/wellness
import dormitoriesImage from '@/react-app/assets/unnamed(286).png'; // Suitable for modern building/housing
import auditoriumImage from '@/react-app/assets/unnamed(605).png'; // Suitable for lecture hall/event

const clubs = [
  { name: 'Robotics Club', category: 'Technical', members: '120+' },
  { name: 'AI & ML Society', category: 'Technical', members: '150+' },
  { name: 'Coding Club', category: 'Technical', members: '200+' },
  { name: 'Drama Society', category: 'Cultural', members: '80+' },
  { name: 'Music Band', category: 'Cultural', members: '60+' },
  { name: 'Photography Club', category: 'Arts', members: '90+' },
  { name: 'Dance Team', category: 'Cultural', members: '70+' },
  { name: 'Entrepreneurship Cell', category: 'Professional', members: '100+' },
  { name: 'Environmental Club', category: 'Social', members: '85+' },
  { name: 'Literary Society',
    category: 'Cultural',
    members: '65+'
  },
  { name: 'Sports Committee', category: 'Sports', members: '180+' },
  { name: 'Debate Club', category: 'Academic', members: '75+' }
];

const facilities = [
  {
    icon: BookOpen,
    name: 'Modern Library',
    description: '100,000+ books, digital resources, and 24/7 study spaces',
    image: libraryImage // Using new local image
  },
  {
    icon: Trophy,
    name: 'Sports Complex',
    description: 'Olympic-size pool, basketball courts, gym, and athletic facilities',
    image: sportsComplexImage // Using new local image
  },
  {
    icon: Coffee,
    name: 'Student Center',
    description: 'Cafeterias, lounges, and collaborative spaces for student activities',
    image: studentCenterImage // Using new local image
  },
  {
    icon: Heart,
    name: 'Health & Wellness',
    description: 'Medical center, counseling services, and fitness programs',
    image: healthWellnessImage // Using new local image
  },
  {
    icon: Users,
    name: 'Dormitories',
    description: 'Modern on-campus housing with study rooms and common areas',
    image: dormitoriesImage // Using new local image
  },
  {
    icon: Music,
    name: 'Auditorium',
    description: '1,000-seat venue for concerts, lectures, and cultural events',
    image: auditoriumImage // Using new local image
  }
];

export default function CampusLifePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Campus Life"
        subtitle="A vibrant community where learning meets living"
        pageType="campus-life" // Added pageType prop
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Experience SUT Life</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Beyond academics, SUT offers a rich campus experience with diverse activities, 
              state-of-the-art facilities, and a supportive community that fosters personal growth. 
              The campus houses modern academic buildings, labs, innovation and entrepreneurship centers, 
              sports fields, and recreational spaces designed for collaborative learning and personal growth.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {facilities.map((facility, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={facility.image}
                    alt={facility.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-4">
                    <facility.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{facility.name}</h3>
                  <p className="text-gray-600">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl p-12 mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Student Clubs & Organizations</h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              Join one of our 50+ student clubs and organizations to pursue your passions, 
              develop leadership skills, and build lasting friendships. Sports and extracurriculars are integral, 
              with clubs, organizations, and events fostering a vibrant university community.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {clubs.map((club, index) => (
                <div 
                  key={index}
                  className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all"
                >
                  <h3 className="font-bold text-gray-900 mb-1">{club.name}</h3>
                  <p className="text-sm text-teal-600 mb-2">{club.category}</p>
                  <p className="text-sm text-gray-600">{club.members} members</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Cultural Events & Activities</h2>
              <p className="text-lg text-gray-600 mb-6">
                SUT's calendar is filled with exciting cultural events, technical festivals, 
                sports competitions, and guest lectures throughout the year.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">TechFest</p>
                    <p className="text-gray-600">Annual technical symposium with competitions and workshops</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Cultural Fest</p>
                    <p className="text-gray-600">Showcase of music, dance, drama, and arts</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-coral-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Sports Week</p>
                    <p className="text-gray-600">Inter-department tournaments and athletic competitions</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Industry Talks</p>
                    <p className="text-gray-600">Guest lectures from industry leaders and innovators</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="relative">
              <img 
                src={campusLifeEventsImage}
                alt="Campus Events"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gradient-to-br from-teal-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Be Part of Our Community</h2>
          <p className="text-xl mb-8 opacity-90">
            Join a diverse and inclusive community of students, faculty, and staff 
            committed to excellence, innovation, and personal growth.
          </p>
          <Link to="/contact" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            Schedule a Campus Visit
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}