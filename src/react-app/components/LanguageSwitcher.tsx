import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.documentElement.setAttribute('lang', lng);
    if (lng === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
    }
  };

  const currentLanguage = i18n.language;

  return (
    <div className="relative group">
      <button className="flex items-center space-x-1 text-gray-700 hover:text-teal-600 transition-colors p-2 rounded-md">
        <Globe className="w-5 h-5" />
        <span className="hidden sm:inline-block">
          {currentLanguage === 'en' ? 'English' :
           currentLanguage === 'ar' ? 'العربية' :
           currentLanguage === 'fr' ? 'Français' :
           currentLanguage === 'it' ? 'Italiano' : 'Language'}
        </span>
      </button>
      <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl py-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300 z-50">
        <button
          onClick={() => changeLanguage('en')}
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
        >
          English
        </button>
        <button
          onClick={() => changeLanguage('ar')}
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
        >
          العربية
        </button>
        <button
          onClick={() => changeLanguage('fr')}
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
        >
          Français
        </button>
        <button
          onClick={() => changeLanguage('it')}
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
        >
          Italiano
        </button>
      </div>
    </div>
  );
}