import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Calendar, FileText, Mail, BookOpen, Newspaper } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

export default function RegistrarPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        titleKey="pageHeader.registrarOffice.title"
        subtitleKey="pageHeader.registrarOffice.subtitle"
        backgroundImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('registrarPage.welcomeRegistrarTitle')}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('registrarPage.welcomeRegistrarSubtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {/* Registration */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('registrarPage.registrationTitle')}</h3>
              <p className="text-gray-600 mb-4">
                {t('registrarPage.registrationDescription')}
              </p>
              <Link to="#" className="text-teal-600 font-semibold hover:text-teal-700 transition-colors">
                {t('registrarPage.viewRegistrationGuide')}
              </Link>
            </div>

            {/* Records & Transcripts */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('registrarPage.recordsTranscriptsTitle')}</h3>
              <p className="text-gray-600 mb-4">
                {t('registrarPage.recordsTranscriptsDescription')}
              </p>
              <Link to="#" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                {t('registrarPage.requestTranscripts')}
              </Link>
            </div>

            {/* Academic Calendar */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('registrarPage.academicCalendarTitle')}</h3>
              <p className="text-gray-600 mb-4">
                {t('registrarPage.academicCalendarDescription')}
              </p>
              <Link to="#" className="text-coral-600 font-semibold hover:text-coral-700 transition-colors">
                {t('registrarPage.viewCalendar')}
              </Link>
            </div>

            {/* Forms & Documents */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('registrarPage.formsDocumentsTitle')}</h3>
              <p className="text-gray-600 mb-4">
                {t('registrarPage.formsDocumentsDescription')}
              </p>
              <Link to="#" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                {t('registrarPage.downloadForms')}
              </Link>
            </div>

            {/* News & Announcements */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <Newspaper className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('registrarPage.newsAnnouncementsTitle')}</h3>
              <p className="text-gray-600 mb-4">
                {t('registrarPage.newsAnnouncementsDescription')}
              </p>
              <Link to="/events" className="text-green-600 font-semibold hover:text-green-700 transition-colors">
                {t('registrarPage.viewAllNews')}
              </Link>
            </div>

            {/* Contact Info */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('registrarPage.contactInformationTitle')}</h3>
              <p className="text-gray-600 mb-4">
                {t('registrarPage.contactInformationDescription')}
              </p>
              <Link to="/contact" className="text-yellow-600 font-semibold hover:text-yellow-700 transition-colors">
                {t('registrarPage.contactUs')}
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{t('registrarPage.furtherAssistanceTitle')}</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
              {t('registrarPage.furtherAssistanceSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all">
                {t('registrarPage.contactRegistrar')}
              </Link>
              <a href="#" className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-full font-semibold transition-all">
                {t('registrarPage.studentPortal')}
              </a>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}