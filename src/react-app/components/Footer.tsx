import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-teal-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/admissions" className="text-gray-300 hover:text-white transition-colors">Admissions</a></li>
              <li><a href="/programs" className="text-gray-300 hover:text-white transition-colors">Academic Programs</a></li>
              <li><a href="/research" className="text-gray-300 hover:text-white transition-colors">Research</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="/leadership" className="text-gray-300 hover:text-white transition-colors">Leadership</a></li>
              <li><a href="/academic-team" className="text-gray-300 hover:text-white transition-colors">Faculty</a></li>
              <li><a href="/partnerships" className="text-gray-300 hover:text-white transition-colors">Partnerships</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Campus Life</h3>
            <ul className="space-y-2">
              <li><a href="/campus-life" className="text-gray-300 hover:text-white transition-colors">Student Life</a></li>
              <li><a href="/campus-life" className="text-gray-300 hover:text-white transition-colors">Sports & Clubs</a></li>
              <li><a href="/campus-life" className="text-gray-300 hover:text-white transition-colors">Housing</a></li>
              <li><a href="/campus-life" className="text-gray-300 hover:text-white transition-colors">Facilities</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-teal-400" />
                <span className="text-gray-300">Badr City, Cairo Governorate, Egypt</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-teal-400" />
                <span className="text-gray-300">+20 15 5555 0515</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-teal-400" />
                <span className="text-gray-300">info@sut.edu.eg</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="#" className="hover:text-teal-400 transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-teal-400 transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-teal-400 transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-teal-400 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-teal-400 transition-colors">
              <Youtube className="w-6 h-6" />
            </a>
          </div>

          <p className="text-gray-400 text-sm">
            © 2025 Elsewedy University of Technology. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
