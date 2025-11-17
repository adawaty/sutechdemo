import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Calendar, FileText, DollarSign, GraduationCap, CheckCircle, Clock, User } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

const admissionSteps = [
  {
    icon: FileText,
    titleKey: 'admissionsPage.step1Title',
    descriptionKey: 'admissionsPage.step1Description'
  },
  {
    icon: FileText,
    titleKey: 'admissionsPage.step2Title',
    descriptionKey: 'admissionsPage.step2Description'
  },
  {
    icon: CheckCircle,
    titleKey: 'admissionsPage.step3Title',
    descriptionKey: 'admissionsPage.step3Description'
  },
  {
    icon: GraduationCap,
    titleKey: 'admissionsPage.step4Title',
    descriptionKey: 'admissionsPage.step4Description'
  },
  {
    icon: CheckCircle,
    titleKey: 'admissionsPage.step5Title',
    descriptionKey: 'admissionsPage.step5Description'
  },
  {
    icon: DollarSign,
    titleKey: 'admissionsPage.step6Title',
    descriptionKey: 'admissionsPage.step6Description'
  }
];

const keyDates = [
  { eventKey: 'admissionsPage.applicationOpens', date: 'October 1, 2025' },
  { eventKey: 'admissionsPage.applicationDeadline', date: 'March 15, 2026' },
  { eventKey: 'admissionsPage.entranceTest', date: 'April 10-15, 2026' },
  { eventKey: 'admissionsPage.resultsAnnounced', date: 'May 1, 2026' },
  { eventKey: 'admissionsPage.enrollmentDeadline', date: 'June 15, 2026' },
  { eventKey: 'admissionsPage.orientationWeek', date: 'August 20-25, 2026' },
  { eventKey: 'admissionsPage.classesBegin', date: 'September 1, 2026' }
];

export default function AdmissionsPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        titleKey="pageHeader.admissions.title"
        subtitleKey="pageHeader.admissions.subtitle"
        backgroundImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('admissionsPage.admissionProcessTitle')}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('admissionsPage.admissionProcessSubtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {admissionSteps.map((step, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-sm font-semibold text-teal-600 mb-2">Step {index + 1}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{t(step.titleKey)}</h3>
                <p className="text-gray-600">{t(step.descriptionKey)}</p>
              </div>
            ))}
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="bg-gradient-to-br from-teal-600 to-purple-600 text-white p-10 rounded-2xl shadow-2xl">
              <div className="flex items-center space-x-3 mb-6">
                <Calendar className="w-8 h-8" />
                <h2 className="text-3xl font-bold">{t('admissionsPage.importantDatesTitle')}</h2>
              </div>
              <div className="space-y-4">
                {keyDates.map((item, index) => (
                  <div 
                    key={index}
                    className="flex justify-between items-center pb-4 border-b border-white/20 last:border-0"
                  >
                    <span className="font-semibold">{t(item.eventKey)}</span>
                    <span className="text-teal-100">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('admissionsPage.admissionRequirementsTitle')}</h2>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{t('admissionsPage.academicExcellenceTitle')}</p>
                    <p className="text-gray-600">{t('admissionsPage.academicExcellenceDescription')}</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{t('admissionsPage.englishProficiencyTitle')}</p>
                    <p className="text-gray-600">{t('admissionsPage.englishProficiencyDescription')}</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{t('admissionsPage.entranceExaminationTitle')}</p>
                    <p className="text-gray-600">{t('admissionsPage.entranceExaminationDescription')}</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{t('admissionsPage.personalStatementTitle')}</p>
                    <p className="text-gray-600">{t('admissionsPage.personalStatementDescription')}</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{t('admissionsPage.recommendationsTitle')}</p>
                    <p className="text-gray-600">{t('admissionsPage.recommendationsDescription')}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-coral-50 to-purple-50 rounded-2xl p-12 mb-20">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <DollarSign className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t('admissionsPage.tuitionFeesTitle')}</h3>
                <p className="text-3xl font-bold text-teal-600 mb-2">$15,000</p>
                <p className="text-gray-600">{t('admissionsPage.perAcademicYear')}</p>
              </div>
              
              <div className="text-center">
                <GraduationCap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t('admissionsPage.scholarshipsTitle')}</h3>
                <p className="text-3xl font-bold text-purple-600 mb-2">Up to 75%</p>
                <p className="text-gray-600">{t('admissionsPage.meritBasedAwards')}</p>
              </div>
              
              <div className="text-center">
                <Clock className="w-12 h-12 text-coral-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t('admissionsPage.programDurationTitle')}</h3>
                <p className="text-3xl font-bold text-coral-600 mb-2">4 Years</p>
                <p className="text-gray-600">{t('admissionsPage.btechDegree')}</p>
              </div>
            </div>
            
            <div className="text-center">
              <Link to="/admissions" className="bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg text-lg">
                {t('admissionsPage.applyNow')}
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">{t('admissionsPage.forCurrentStudentsTitle')}</h2>
            <p className="text-lg text-gray-600 text-center mb-8 max-w-3xl mx-auto">
              {t('admissionsPage.forCurrentStudentsSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all flex items-center justify-center space-x-2">
                <User className="w-5 h-5" />
                <span>{t('admissionsPage.studentPortal')}</span>
              </a>
              <Link to="/registrar" className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-full font-semibold transition-all flex items-center justify-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>{t('admissionsPage.registrarServices')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">{t('admissionsPage.haveQuestionsTitle')}</h2>
          <p className="text-lg text-gray-600 mb-8">
            {t('admissionsPage.haveQuestionsSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all">
              {t('admissionsPage.contactAdmissions')}
            </Link>
            <Link to="/campus-life" className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-full font-semibold transition-all">
              {t('admissionsPage.scheduleCampusVisit')}
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}