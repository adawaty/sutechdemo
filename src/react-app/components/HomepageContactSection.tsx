import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import campusMapImage from '@/react-app/assets/unnamed(014).png'; // New image import

export default function HomepageContactSection() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    alert('Thank you for subscribing to our newsletter!');
    setEmail('');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-teal-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            We're here to help you with any questions about SUT.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-6 h-6 mt-1 flex-shrink-0 text-teal-400" />
                <span className="text-gray-300">Badr City, Cairo Governorate, Egypt</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-6 h-6 flex-shrink-0 text-teal-400" />
                <span className="text-gray-300">+20 15 5555 0515</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-6 h-6 flex-shrink-0 text-teal-400" />
                <span className="text-gray-300">info@sut.edu.eg</span>
              </li>
            </ul>
            <div className="mt-8 aspect-video bg-gray-800 rounded-xl overflow-hidden">
              <img 
                src={campusMapImage}
                alt="Campus Map"
                className="w-full h-full object-cover opacity-70"
              />
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">Stay Connected</h3>
            <p className="text-gray-300 mb-4">Follow us on social media for the latest updates.</p>
            <div className="flex space-x-4 mb-8">
              <a href="#" className="hover:text-teal-400 transition-colors">
                <Facebook className="w-7 h-7" />
              </a>
              <a href="#" className="hover:text-teal-400 transition-colors">
                <Twitter className="w-7 h-7" />
              </a>
              <a href="#" className="hover:text-teal-400 transition-colors">
                <Instagram className="w-7 h-7" />
              </a>
              <a href="#" className="hover:text-teal-400 transition-colors">
                <Linkedin className="w-7 h-7" />
              </a>
            </div>

            <h3 className="text-2xl font-bold mb-6">Newsletter Signup</h3>
            <p className="text-gray-300 mb-4">Get the latest news and updates delivered to your inbox.</p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-teal-500"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="text-center pt-12 border-t border-gray-700">
          <h3 className="text-3xl font-bold mb-8">Ready to Connect?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Contact Us
            </Link>
            <Link to="/campus-life" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
              Visit Campus
            </Link>
            <Link to="/admissions" className="bg-white text-purple-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Apply Now
            </Link>
            <Link to="/events" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
              Schedule Tour
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}