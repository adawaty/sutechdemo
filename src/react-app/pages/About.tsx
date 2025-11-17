import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Link } from 'react-router';
import { Award, Globe, Lightbulb, Cpu, Zap, Target } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function AboutPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        titleKey="pageHeader.aboutSUT.title"
        subtitleKey="pageHeader.aboutSUT.subtitle"
        backgroundImage="https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 text-white px-4 py-2 rounded-full mb-4 font-semibold text-sm">
                {t('aboutPage.firstPolytechnicHighlight')}
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{t('aboutPage.whoWeAreTitle')}</h2>
              <p className="text-lg text-gray-600 mb-6">
                {t('aboutPage.whoWeArePara1')}
              </p>
              <p className="text-gray-600 mb-6">
                {t('aboutPage.whoWeArePara2')}
              </p>
              <Link 
                to="/leadership"
                className="inline-block bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg"
              >
                {t('aboutPage.meetLeadership')}
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 to-purple-400 rounded-2xl opacity-20 blur-xl"></div>
              <img 
                src="https://mocha-cdn.com/019a915a-43ad-79d8-862b-c0b82303a1b2/screenshotresized-sut.edu.eg-.png"
                alt="SUT Campus"
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t('aboutPage.visionMissionTitle')}</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('aboutPage.ourVisionTitle')}</h3>
                <p className="text-gray-600">
                  {t('aboutPage.ourVisionText')}
                </p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('aboutPage.ourMissionTitle')}</h3>
                <p className="text-gray-600">
                  {t('aboutPage.ourMissionText')}
                </p>
              </div>
            </div>
          </div>
          
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t('aboutPage.coreValuesTitle')}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('aboutPage.aiDrivenLearningTitle')}</h3>
                <p className="text-gray-600">
                  {t('aboutPage.aiDrivenLearningText')}
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('aboutPage.handsOnExperienceTitle')}</h3>
                <p className="text-gray-600">
                  {t('aboutPage.handsOnExperienceText')}
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('aboutPage.industryAlignmentTitle')}</h3>
                <p className="text-gray-600">
                  {t('aboutPage.industryAlignmentText')}
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-8 rounded-2xl shadow-lg text-white">
              <Award className="w-12 h-12 mb-4 opacity-90" />
              <h3 className="text-2xl font-bold mb-4">{t('aboutPage.accreditedExcellenceTitle')}</h3>
              <p className="text-teal-50">
                {t('aboutPage.accreditedExcellenceText')}
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-8 rounded-2xl shadow-lg text-white">
              <Globe className="w-12 h-12 mb-4 opacity-90" />
              <h3 className="text-2xl font-bold mb-4">{t('aboutPage.globalPerspectiveTitle')}</h3>
              <p className="text-purple-50">
                {t('aboutPage.globalPerspectiveText')}
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-coral-500 to-coral-600 p-8 rounded-2xl shadow-lg text-white">
              <Lightbulb className="w-12 h-12 mb-4 opacity-90" />
              <h3 className="text-2xl font-bold mb-4">{t('aboutPage.innovationHubTitle')}</h3>
              <p className="text-coral-50">
                {t('aboutPage.innovationHubText')}
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-900 via-purple-900 to-teal-900 rounded-3xl p-12 mb-20 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative">
              <h2 className="text-4xl font-bold mb-8 text-center">{t('aboutPage.sutByNumbersTitle')}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center backdrop-blur-sm bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="text-5xl font-bold text-teal-400 mb-2">5,000+</div>
                  <p className="text-white/90 font-semibold">{t('aboutPage.studentsEnrolled')}</p>
                </div>
                <div className="text-center backdrop-blur-sm bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="text-5xl font-bold text-purple-400 mb-2">100+</div>
                  <p className="text-white/90 font-semibold">{t('aboutPage.industryPartners')}</p>
                </div>
                <div className="text-center backdrop-blur-sm bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="text-5xl font-bold text-coral-400 mb-2">60%</div>
                  <p className="text-white/90 font-semibold">{t('aboutPage.practicalTraining')}</p>
                </div>
                <div className="text-center backdrop-blur-sm bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="text-5xl font-bold text-blue-400 mb-2">95%</div>
                  <p className="text-white/90 font-semibold">{t('aboutPage.employmentRate')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gradient-to-br from-teal-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">{t('aboutPage.whyChooseSUTProgramsTitle')}</h2>
          <p className="text-xl mb-8 opacity-90">
            {t('aboutPage.whyChooseSUTProgramsText')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              {t('hero.applyNow')}
            </Link>
            <Link to="/academics" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white/50 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
              {t('aboutPage.viewPrograms')}
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}