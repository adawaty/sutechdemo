import { ChevronRight, Brain, Zap, Leaf, Palette, Cog } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next'; // Import useTranslation

const programsOverview = [
  {
    icon: Brain,
    nameKey: 'academic_programs_overview.ai_ce_name',
    descriptionKey: 'academic_programs_overview.ai_ce_description',
    link: '/academics',
    color: 'from-teal-500 to-teal-600'
  },
  {
    icon: Palette,
    nameKey: 'academic_programs_overview.art_design_name',
    descriptionKey: 'academic_programs_overview.art_design_description',
    link: '/academics',
    color: 'from-coral-500 to-coral-600'
  },
  {
    icon: Zap,
    nameKey: 'academic_programs_overview.electrical_eng_name',
    descriptionKey: 'academic_programs_overview.electrical_eng_description',
    link: '/academics',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Leaf,
    nameKey: 'academic_programs_overview.env_sustain_name',
    descriptionKey: 'academic_programs_overview.env_sustain_description',
    link: '/academics',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Cog,
    nameKey: 'academic_programs_overview.mech_robotics_name',
    descriptionKey: 'academic_programs_overview.mech_robotics_description',
    link: '/academics',
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    icon: Brain, // Reusing Brain for Data Science & Analytics as Database was unused
    nameKey: 'academic_programs_overview.data_science_name',
    descriptionKey: 'academic_programs_overview.data_science_description',
    link: '/academics',
    color: 'from-pink-500 to-pink-600'
  }
];

export default function AcademicProgramsOverview() {
  const { t } = useTranslation(); // Initialize useTranslation

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-teal-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('academic_programs_overview.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('academic_programs_overview.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {programsOverview.map((program, index) => (
            <Link
              key={index}
              to={program.link}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${program.color}`} />
              <div className="p-8 flex flex-col items-center text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${program.color} rounded-full mb-6 group-hover:scale-110 transition-transform`}>
                  <program.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                  {t(program.nameKey)}
                </h3>
                <p className="text-gray-600 mb-6">{t(program.descriptionKey)}</p>
                <span className="text-teal-600 font-semibold hover:text-teal-700 flex items-center group-hover:translate-x-2 transition-transform">
                  {t('academic_programs_overview.learn_more')}
                  <ChevronRight className="w-5 h-5 ml-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/academics" className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            {t('academic_programs_overview.view_all_programs')}
          </Link>
        </div>
      </div>
    </section>
  );
}