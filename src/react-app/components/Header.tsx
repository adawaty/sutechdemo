import { Menu, Search, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next'; // Import useTranslation
import LanguageSwitcher from './LanguageSwitcher'; // Import LanguageSwitcher

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const { t, i18n } = useTranslation(); // Initialize useTranslation

  const isRTL = i18n.dir() === 'rtl';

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
                <span>{{t('header.about')}}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {aboutDropdown && (
                <div className={`absolute top-full ${isRTL ? 'right-0' : 'left-0'} w-48 bg-white rounded-lg shadow-xl py-2 animate-fade-in`}>
                  <Link to="/about" className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors">
                    {{t('header.about')}} SUT
                  </Link>
                  <Link to="/leadership" className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors">
                    {{t('header.leadership')}}
                  </Link>
                  <Link to="/academic-team" className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors">
                    {{t('header.academic_team')}}
                  </Link>
                </div>
              )}
            </div>
            <Link to="/academics" className="text-gray-700 hover:text-teal-600 transition-colors">{{t('header.academics')}}</Link>
            <Link to="/admissions" className="text-gray-700 hover:text-teal-600 transition-colors">{{t('header.admissions')}}</Link>
            <Link to="/registrar" className="text-gray-700 hover:text-teal-600 transition-colors">{{t('header.registrar')}}</Link>
            <Link to="/innovation" className="text-gray-700 hover:text-teal-600 transition-colors">{{t('header.innovation')}}</Link>
            <Link to="/events" className="text-gray-700 hover:text-teal-600 transition-colors">{{t('header.events')}}</Link>
            <Link to="/partners" className="text-gray-700 hover:text-teal-600 transition-colors">{{t('header.partners')}}</Link>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <LanguageSwitcher />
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
            <Link to="/about" className="block text-gray-700 hover:text-teal-600 transition-colors">{{t('header.about')}} SUT</Link>
            <Link to="/leadership" className="block pl-4 text-gray-600 hover:text-teal-600 transition-colors">{{t('header.leadership')}}</Link>
            <Link to="/academic-team" className="block pl-4 text-gray-600 hover:text-teal-600 transition-colors">{{t('header.academic_team')}}</Link>
            <Link to="/academics" className="block text-gray-700 hover:text-teal-600 transition-colors">{{t('header.academics')}}</Link>
            <Link to="/admissions" className="block text-gray-700 hover:text-teal-600 transition-colors">{{t('header.admissions')}}</Link>
            <Link to="/registrar" className="block text-gray-700 hover:text-teal-600 transition-colors">{{t('header.registrar')}}</Link>
            <Link to="/innovation" className="block text-gray-700 hover:text-teal-600 transition-colors">{{t('header.innovation')}}</Link>
            <Link to="/events" className="block text-gray-700 hover:text-teal-600 transition-colors">{{t('header.events')}}</Link>
            <Link to="/partners" className="block text-gray-700 hover:text-teal-600 transition-colors">{{t('header.partners')}}</Link>
            <Link to="/contact" className="block text-gray-700 hover:text-teal-600 transition-colors">{{t('header.contact')}}</Link>
            <div className="pl-4">
              <LanguageSwitcher />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}