import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher'; // Import LanguageSwitcher

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-teal-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">{t('footer.aboutUs')}</Link></li>
              <li><Link to="/admissions" className="text-gray-300 hover:text-white transition-colors">{t('header.admissions')}</Link></li>
              <li><Link to="/academics" className="text-gray-300 hover:text-white transition-colors">{t('footer.academicPrograms')}</Link></li>
              <li><Link to="/research" className="text-gray-300 hover:text-white transition-colors">{t('footer.research')}</Link></li>
              <li><Link to="/innovation" className="text-gray-300 hover:text-white transition-colors">{t('footer.innovationCenter')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">{t('footer.resources')}</h3>
            <ul className="space-y-2">
              <li><Link to="/leadership" className="text-gray-300 hover:text-white transition-colors">{t('header.leadership')}</Link></li>
              <li><Link to="/academic-team" className="text-gray-300 hover:text-white transition-colors">{t('footer.faculty')}</Link></li>
              <li><Link to="/partners" className="text-gray-300 hover:text-white transition-colors">{t('footer.partnerships')}</Link></li>
              <li><Link to="/events" className="text-gray-300 hover:text-white transition-colors">{t('header.events')}</Link></li>
              <li><Link to="/registrar" className="text-gray-300 hover:text-white transition-colors">{t('header.registrar')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">{t('footer.campusLife')}</h3>
            <ul className="space-y-2">
              <li><Link to="/campus-life" className="text-gray-300 hover:text-white transition-colors">{t('footer.studentLife')}</Link></li>
              <li><Link to="/campus-life" className="text-gray-300 hover:text-white transition-colors">{t('footer.sportsClubs')}</Link></li>
              <li><Link to="/campus-life" className="text-gray-300 hover:text-white transition-colors">{t('footer.housing')}</Link></li>
              <li><Link to="/campus-life" className="text-gray-300 hover:text-white transition-colors">{t('footer.facilities')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">{t('footer.contactUs')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-teal-400" />
                <span className="text-gray-300">{t('footer.address')}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-teal-400" />
                <span className="text-gray-300">{t('footer.phone')}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-teal-400" />
                <span className="text-gray-300">{t('footer.email')}</span>
              </li>
            </ul>
            <div className="mt-6">
              <LanguageSwitcher />
            </div>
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
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}