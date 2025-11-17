import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Microscope, Rocket, Lightbulb, Award } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

const researchCenters = [
  {
    nameKey: 'researchPage.aiResearchCenter.name',
    descriptionKey: 'researchPage.aiResearchCenter.description',
    focusKeys: ['researchPage.aiResearchCenter.focus.0', 'researchPage.aiResearchCenter.focus.1', 'researchPage.aiResearchCenter.focus.2', 'researchPage.aiResearchCenter.focus.3'],
    funding: '$2.5M',
    publications: '150+ papers',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'
  },
  {
    nameKey: 'researchPage.sustainableEnergyLab.name',
    descriptionKey: 'researchPage.sustainableEnergyLab.description',
    focusKeys: ['researchPage.sustainableEnergyLab.focus.0', 'researchPage.sustainableEnergyLab.focus.1', 'researchPage.sustainableEnergyLab.focus.2', 'researchPage.sustainableEnergyLab.focus.3'],
    funding: '$3.2M',
    publications: '120+ papers',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80'
  },
  {
    nameKey: 'researchPage.roboticsAutomationInstitute.name',
    descriptionKey: 'researchPage.roboticsAutomationInstitute.description',
    focusKeys: ['researchPage.roboticsAutomationInstitute.focus.0', 'researchPage.roboticsAutomationInstitute.focus.1', 'researchPage.roboticsAutomationInstitute.focus.2', 'researchPage.roboticsAutomationInstitute.focus.3'],
    funding: '$2.8M',
    publications: '100+ papers',
    image: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=800&q=80'
  },
  {
    nameKey: 'researchPage.advancedMaterialsResearchCenter.name',
    descriptionKey: 'researchPage.advancedMaterialsResearchCenter.description',
    focusKeys: ['researchPage.advancedMaterialsResearchCenter.focus.0', 'researchPage.advancedMaterialsResearchCenter.focus.1', 'researchPage.advancedMaterialsResearchCenter.focus.2', 'researchPage.advancedMaterialsResearchCenter.focus.3'],
    funding: '$2.0M',
    publications: '90+ papers',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80'
  },
  {
    nameKey: 'researchPage.cybersecurityResearchLab.name',
    descriptionKey: 'researchPage.cybersecurityResearchLab.description',
    focusKeys: ['researchPage.cybersecurityResearchLab.focus.0', 'researchPage.cybersecurityResearchLab.focus.1', 'researchPage.cybersecurityResearchLab.focus.2', 'researchPage.cybersecurityResearchLab.focus.3'],
    funding: '$1.8M',
    publications: '80+ papers',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80'
  },
  {
    nameKey: 'researchPage.biomedicalEngineeringResearchGroup.name',
    descriptionKey: 'researchPage.biomedicalEngineeringResearchGroup.description',
    focusKeys: ['researchPage.biomedicalEngineeringResearchGroup.focus.0', 'researchPage.biomedicalEngineeringResearchGroup.focus.1', 'researchPage.biomedicalEngineeringResearchGroup.focus.2', 'researchPage.biomedicalEngineeringResearchGroup.focus.3'],
    funding: '$2.2M',
    publications: '95+ papers',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80'
  },
  {
    nameKey: 'researchPage.industrialSafetyEnvironmentalResearch.name',
    descriptionKey: 'researchPage.industrialSafetyEnvironmentalResearch.description',
    focusKeys: ['researchPage.industrialSafetyEnvironmentalResearch.focus.0', 'researchPage.industrialSafetyEnvironmentalResearch.focus.1', 'researchPage.industrialSafetyEnvironmentalResearch.focus.2', 'researchPage.industrialSafetyEnvironmentalResearch.focus.3', 'researchPage.industrialSafetyEnvironmentalResearch.focus.4'],
    funding: '$1.5M',
    publications: '70+ papers',
    image: 'https://images.unsplash.com/photo-1581092911881-019232391122?w=800&q=80'
  },
  {
    nameKey: 'researchPage.chemicalEngineeringResearchUnit.name',
    descriptionKey: 'researchPage.chemicalEngineeringResearchUnit.description',
    focusKeys: ['researchPage.chemicalEngineeringResearchUnit.focus.0', 'researchPage.chemicalEngineeringResearchUnit.focus.1', 'researchPage.chemicalEngineeringResearchUnit.focus.2', 'researchPage.chemicalEngineeringResearchUnit.focus.3', 'researchPage.chemicalEngineeringResearchUnit.focus.4'],
    funding: '$1.9M',
    publications: '85+ papers',
    image: 'https://images.unsplash.com/photo-1532187863566-249267f2174d?w=800&q=80'
  }
];

const achievements = [
  {
    icon: Award,
    titleKey: 'researchPage.bestInnovationAward.title',
    descriptionKey: 'researchPage.bestInnovationAward.description',
    yearKey: 'researchPage.bestInnovationAward.year'
  },
  {
    icon: Rocket,
    titleKey: 'researchPage.patentsFiled.title',
    descriptionKey: 'researchPage.patentsFiled.description',
    yearKey: 'researchPage.patentsFiled.year'
  },
  {
    icon: Microscope,
    titleKey: 'researchPage.topResearchUniversity.title',
    descriptionKey: 'researchPage.topResearchUniversity.description',
    yearKey: 'researchPage.topResearchUniversity.year'
  },
  {
    icon: Lightbulb,
    titleKey: 'researchPage.startupsIncubated.title',
    descriptionKey: 'researchPage.startupsIncubated.description',
    yearKey: 'researchPage.startupsIncubated.year'
  }
];

export default function ResearchPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        titleKey="pageHeader.research.title"
        subtitleKey="pageHeader.research.subtitle"
        backgroundImage="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('researchPage.researchExcellenceTitle')}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('researchPage.researchExcellenceSubtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-4">
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t(achievement.titleKey)}</h3>
                <p className="text-gray-600 text-sm mb-2">{t(achievement.descriptionKey)}</p>
                <span className="text-teal-600 font-semibold">{t(achievement.yearKey)}</span>
              </div>
            ))}
          </div>
          
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">{t('researchPage.researchCentersTitle')}</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {researchCenters.map((center, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={center.image}
                      alt={t(center.nameKey)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{t(center.nameKey)}</h3>
                    <p className="text-gray-600 mb-6">{t(center.descriptionKey)}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Research Focus</h4>
                      <div className="flex flex-wrap gap-2">
                        {center.focusKeys.map((areaKey, idx) => (
                          <span 
                            key={idx}
                            className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm"
                          >
                            {t(areaKey)}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                      <div>
                        <p className="text-sm text-gray-600">{t('researchPage.annualFunding')}</p>
                        <p className="font-bold text-teal-600">{center.funding}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">{t('researchPage.publications')}</p>
                        <p className="font-bold text-purple-600">{center.publications}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gradient-to-br from-teal-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">{t('researchPage.studentResearchOpportunitiesTitle')}</h2>
          <p className="text-xl mb-8 opacity-90">
            {t('researchPage.studentResearchOpportunitiesSubtitle')}
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <p className="text-teal-100">{t('researchPage.studentResearchers')}</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <p className="text-teal-100">{t('researchPage.activeProjects')}</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">$14M</div>
              <p className="text-teal-100">{t('researchPage.researchFunding')}</p>
            </div>
          </div>
          <Link to="/innovation" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            {t('researchPage.exploreResearchOpportunities')}
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}