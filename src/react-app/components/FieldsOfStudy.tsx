import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next'; // Import useTranslation

const fields = [
  {
    nameKey: 'fields_of_study.field1_name',
    color: 'from-coral-400 to-coral-500',
    programsKeys: ['fields_of_study.field1_program1', 'fields_of_study.field1_program2', 'fields_of_study.field1_program3']
  },
  {
    nameKey: 'fields_of_study.field2_name',
    color: 'from-teal-400 to-teal-500',
    programsKeys: ['fields_of_study.field2_program1', 'fields_of_study.field2_program2', 'fields_of_study.field2_program3']
  },
  {
    nameKey: 'fields_of_study.field3_name',
    color: 'from-blue-400 to-blue-500',
    programsKeys: ['fields_of_study.field3_program1', 'fields_of_study.field3_program2', 'fields_of_study.field3_program3']
  },
  {
    nameKey: 'fields_of_study.field4_name',
    color: 'from-green-400 to-green-500',
    programsKeys: ['fields_of_study.field4_program1', 'fields_of_study.field4_program2', 'fields_of_study.field4_program3']
  }
];

export default function FieldsOfStudy() {
  const { t } = useTranslation(); // Initialize useTranslation

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-teal-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('fields_of_study.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('fields_of_study.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {fields.map((field, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${field.color}`} />
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors">
                  {t(field.nameKey)}
                </h3>
                <ul className="space-y-2 mb-6">
                  {field.programsKeys.map((programKey, idx) => (
                    <li key={idx} className="flex items-center text-gray-600">
                      <ChevronRight className="w-5 h-5 text-teal-500 mr-2" />
                      {t(programKey)}
                    </li>
                  ))}
                </ul>
                <button className="text-teal-600 font-semibold hover:text-teal-700 flex items-center group-hover:translate-x-2 transition-transform">
                  {t('fields_of_study.explore_programs_button')}
                  <ChevronRight className="w-5 h-5 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}