import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next'; // Import useTranslation

const criteriaKeys = [
  'admission_criteria.item1',
  'admission_criteria.item2',
  'admission_criteria.item3',
  'admission_criteria.item4',
  'admission_criteria.item5'
];

export default function AdmissionCriteriaSection() {
  const { t } = useTranslation(); // Initialize useTranslation

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('admission_criteria.title')}
          </h2>
          <p className="text-lg text-gray-600">
            {t('admission_criteria.subtitle')}
          </p>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl p-8 shadow-lg">
          <ul className="space-y-4 mb-8">
            {criteriaKeys.map((key, index) => (
              <li key={index} className="flex items-start space-x-3 text-gray-700">
                <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
          <div className="text-center">
            <Link to="/admissions" className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              {t('admission_criteria.learn_more_button')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}