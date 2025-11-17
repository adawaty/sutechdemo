import { Menu, Search, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [aboutDropdown, setAboutDropdown] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="https://mocha-cdn.com/019a915a-43ad-79d8-862b-c0b82303a1b2/1757256716856-Asset-4-01-(2)-(1).png" 
              alt="SUT Logo" 
              className="h-12 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <div 
              className="relative group"
              onMouseEnter={() => setAboutDropdown(true)}
              onMouseLeave={() => setAboutDropdown(false)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-teal-600 transition-colors">
                <span>About</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {aboutDropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 animate-fade-in">
                  <Link to="/about" className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors">
                    About SUT
                  </Link>
                  <Link to="/leadership" className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors">
                    Leadership
                  </Link>
                  <Link to="/academic-team" className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors">
                    Academic Team
                  </Link>
                </div>
              )}
            </div>
            <Link to="/academics" className="text-gray-700 hover:text-teal-600 transition-colors">Academics</Link>
            <Link to="/admissions" className="text-gray-700 hover:text-teal-600 transition-colors">Admissions</Link>
            <Link to="/registrar" className="text-gray-700 hover:text-teal-600 transition-colors">Registrar</Link>
            <Link to="/innovation" className="text-gray-700 hover:text-teal-600 transition-colors">Innovation</Link>
            <Link to="/events" className="text-gray-700 hover:text-teal-600 transition-colors">Events</Link>
            <Link to="/partners" className="text-gray-700 hover:text-teal-600 transition-colors">Partners</Link>
            <Link to="/contact" className="text-gray-700 hover:text-teal-600 transition-colors">Contact</Link>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5 text-gray-700" />
            </button>
          </nav>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="px-4 py-4 space-y-3">
            <Link to="/about" className="block text-gray-700 hover:text-teal-600 transition-colors">About SUT</Link>
            <Link to="/leadership" className="block pl-4 text-gray-600 hover:text-teal-600 transition-colors">Leadership</Link>
            <Link to="/academic-team" className="block pl-4 text-gray-600 hover:text-teal-600 transition-colors">Academic Team</Link>
            <Link to="/academics" className="block text-gray-700 hover:text-teal-600 transition-colors">Academics</Link>
            <Link to="/admissions" className="block text-gray-700 hover:text-teal-600 transition-colors">Admissions</Link>
            <Link to="/registrar" className="block text-gray-700 hover:text-teal-600 transition-colors">Registrar</Link>
            <Link to="/innovation" className="block text-gray-700 hover:text-teal-600 transition-colors">Innovation</Link>
            <Link to="/events" className="block text-gray-700 hover:text-teal-600 transition-colors">Events</Link>
            <Link to="/partners" className="block text-gray-700 hover:text-teal-600 transition-colors">Partners</Link>
            <Link to="/contact" className="block text-gray-700 hover:text-teal-600 transition-colors">Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}