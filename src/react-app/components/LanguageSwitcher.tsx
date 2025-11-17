import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' }, // UK flag for English
    { code: 'ar', name: 'العربية', flag: '🇪🇬' }, // Egypt flag for Arabic
    { code: 'fr', name: 'Français', flag: '🇫🇷' }, // France flag for French
    { code: 'it', name: 'Italiano', flag: '🇮🇹' }, // Italy flag for Italian
  ];

  return (
    <div className="relative group">
      <button className="flex items-center space-x-1 text-gray-700 hover:text-teal-600 transition-colors p-2">
        <Globe className="w-5 h-5" />
        <span className="hidden sm:inline-block">{t('language_switcher.select_language')}</span>
      </button>
      <div className="absolute top-full right-0 w-40 bg-white rounded-lg shadow-xl py-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-2 transition-all duration-300 z-50">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => changeLanguage(lang.code)}
            className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors flex items-center space-x-2"
          >
            <span className="text-lg">{lang.flag}</span> {/* Display flag */}
            <span>{lang.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}