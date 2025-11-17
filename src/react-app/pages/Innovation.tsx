import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Lightbulb, Rocket, Users, Award } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

export default function InnovationPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        titleKey="pageHeader.innovationCenter.title"
        subtitleKey="pageHeader.innovationCenter.subtitle"
        backgroundImage="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('innovationPage.empoweringInnovatorsTitle')}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('innovationPage.empoweringInnovatorsSubtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-4">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('innovationPage.startupIncubation')}</h3>
              <p className="text-gray-600">{t('innovationPage.startupIncubationDescription')}</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-4">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('innovationPage.mentorshipGuidance')}</h3>
              <p className="text-gray-600">{t('innovationPage.mentorshipGuidanceDescription')}</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('innovationPage.collaborativeLabs')}</h3>
              <p className="text-gray-600">{t('innovationPage.collaborativeLabsDescription')}</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('innovationPage.fundingOpportunities')}</h3>
              <p className="text-gray-600">{t('innovationPage.fundingOpportunitiesDescription')}</p>
            </div>
          </div>

          <div className="text-center">
            <Link to="/contact" className="bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              {t('innovationPage.joinInnovationPrograms')}
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}