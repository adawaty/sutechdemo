import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Brain, Zap, Leaf, Palette, Cog, Code, Shield, Factory, FlaskConical } from 'lucide-react';
import { Link } from 'react-router';
import { useState, useEffect } from 'react'; // Import useState and useEffect
import ContentLoader from '@/react-app/components/ContentLoader'; // Import ContentLoader
import { useTranslation } from 'react-i18next';

const programs = [
  {
    icon: Brain,
    nameKey: 'academicsPage.aiComputerEngineering.name',
    degreeKey: 'academicsPage.aiComputerEngineering.degree',
    durationKey: 'academicsPage.aiComputerEngineering.duration',
    descriptionKey: 'academicsPage.aiComputerEngineering.description',
    curriculumKeys: ['academicsPage.aiComputerEngineering.curriculum.0', 'academicsPage.aiComputerEngineering.curriculum.1', 'academicsPage.aiComputerEngineering.curriculum.2', 'academicsPage.aiComputerEngineering.curriculum.3', 'academicsPage.aiComputerEngineering.curriculum.4', 'academicsPage.aiComputerEngineering.curriculum.5'],
    careersKeys: ['academicsPage.aiComputerEngineering.careers.0', 'academicsPage.aiComputerEngineering.careers.1', 'academicsPage.aiComputerEngineering.careers.2', 'academicsPage.aiComputerEngineering.careers.3'],
    color: 'from-teal-500 to-teal-600'
  },
  {
    icon: Palette,
    nameKey: 'academicsPage.artDesignTechnology.name',
    degreeKey: 'academicsPage.artDesignTechnology.degree',
    durationKey: 'academicsPage.artDesignTechnology.duration',
    descriptionKey: 'academicsPage.artDesignTechnology.description',
    curriculumKeys: ['academicsPage.artDesignTechnology.curriculum.0', 'academicsPage.artDesignTechnology.curriculum.1', 'academicsPage.artDesignTechnology.curriculum.2', 'academicsPage.artDesignTechnology.curriculum.3', 'academicsPage.artDesignTechnology.curriculum.4'],
    careersKeys: ['academicsPage.artDesignTechnology.careers.0', 'academicsPage.artDesignTechnology.careers.1', 'academicsPage.artDesignTechnology.careers.2', 'academicsPage.artDesignTechnology.careers.3'],
    color: 'from-coral-500 to-coral-600'
  },
  {
    icon: Zap,
    nameKey: 'academicsPage.electricalElectronicEngineeringTechnology.name',
    degreeKey: 'academicsPage.electricalElectronicEngineeringTechnology.degree',
    durationKey: 'academicsPage.electricalElectronicEngineeringTechnology.duration',
    descriptionKey: 'academicsPage.electricalElectronicEngineeringTechnology.description',
    curriculumKeys: ['academicsPage.electricalElectronicEngineeringTechnology.curriculum.0', 'academicsPage.electricalElectronicEngineeringTechnology.curriculum.1', 'academicsPage.electricalElectronicEngineeringTechnology.curriculum.2', 'academicsPage.electricalElectronicEngineeringTechnology.curriculum.3', 'academicsPage.electricalElectronicEngineeringTechnology.curriculum.4', 'academicsPage.electricalElectronicEngineeringTechnology.curriculum.5'],
    careersKeys: ['academicsPage.electricalElectronicEngineeringTechnology.careers.0', 'academicsPage.electricalElectronicEngineeringTechnology.careers.1', 'academicsPage.electricalElectronicEngineeringTechnology.careers.2'],
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Leaf,
    nameKey: 'academicsPage.environmentalEngineeringTechnology.name',
    degreeKey: 'academicsPage.environmentalEngineeringTechnology.degree',
    durationKey: 'academicsPage.environmentalEngineeringTechnology.duration',
    descriptionKey: 'academicsPage.environmentalEngineeringTechnology.description',
    curriculumKeys: ['academicsPage.environmentalEngineeringTechnology.curriculum.0', 'academicsPage.environmentalEngineeringTechnology.curriculum.1', 'academicsPage.environmentalEngineeringTechnology.curriculum.2', 'academicsPage.environmentalEngineeringTechnology.curriculum.3', 'academicsPage.environmentalEngineeringTechnology.curriculum.4', 'academicsPage.environmentalEngineeringTechnology.curriculum.5'],
    careersKeys: ['academicsPage.environmentalEngineeringTechnology.careers.0', 'academicsPage.environmentalEngineeringTechnology.careers.1', 'academicsPage.environmentalEngineeringTechnology.careers.2', 'academicsPage.environmentalEngineeringTechnology.careers.3'],
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Code,
    nameKey: 'academicsPage.informationTechnology.name',
    degreeKey: 'academicsPage.informationTechnology.degree',
    durationKey: 'academicsPage.informationTechnology.duration',
    descriptionKey: 'academicsPage.informationTechnology.description',
    curriculumKeys: ['academicsPage.informationTechnology.curriculum.0', 'academicsPage.informationTechnology.curriculum.1', 'academicsPage.informationTechnology.curriculum.2', 'academicsPage.informationTechnology.curriculum.3', 'academicsPage.informationTechnology.curriculum.4', 'academicsPage.informationTechnology.curriculum.5'],
    careersKeys: ['academicsPage.informationTechnology.careers.0', 'academicsPage.informationTechnology.careers.1', 'academicsPage.informationTechnology.careers.2', 'academicsPage.informationTechnology.careers.3'],
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    icon: Shield,
    nameKey: 'academicsPage.networkCyberSecurityTechnology.name',
    degreeKey: 'academicsPage.networkCyberSecurityTechnology.degree',
    durationKey: 'academicsPage.networkCyberSecurityTechnology.duration',
    descriptionKey: 'academicsPage.networkCyberSecurityTechnology.description',
    curriculumKeys: ['academicsPage.networkCyberSecurityTechnology.curriculum.0', 'academicsPage.networkCyberSecurityTechnology.curriculum.1', 'academicsPage.networkCyberSecurityTechnology.curriculum.2', 'academicsPage.networkCyberSecurityTechnology.curriculum.3', 'academicsPage.networkCyberSecurityTechnology.curriculum.4'],
    careersKeys: ['academicsPage.networkCyberSecurityTechnology.careers.0', 'academicsPage.networkCyberSecurityTechnology.careers.1', 'academicsPage.networkCyberSecurityTechnology.careers.2'],
    color: 'from-gray-700 to-gray-800'
  },
  {
    icon: Factory,
    nameKey: 'academicsPage.industrialSafetyEnvironmentalEngineering.name',
    degreeKey: 'academicsPage.industrialSafetyEnvironmentalEngineering.degree',
    durationKey: 'academicsPage.industrialSafetyEnvironmentalEngineering.duration',
    descriptionKey: 'academicsPage.industrialSafetyEnvironmentalEngineering.description',
    curriculumKeys: ['academicsPage.industrialSafetyEnvironmentalEngineering.curriculum.0', 'academicsPage.industrialSafetyEnvironmentalEngineering.curriculum.1', 'academicsPage.industrialSafetyEnvironmentalEngineering.curriculum.2', 'academicsPage.industrialSafetyEnvironmentalEngineering.curriculum.3', 'academicsPage.industrialSafetyEnvironmentalEngineering.curriculum.4'],
    careersKeys: ['academicsPage.industrialSafetyEnvironmentalEngineering.careers.0', 'academicsPage.industrialSafetyEnvironmentalEngineering.careers.1', 'academicsPage.industrialSafetyEnvironmentalEngineering.careers.2'],
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: FlaskConical,
    nameKey: 'academicsPage.chemicalEngineeringTechnology.name',
    degreeKey: 'academicsPage.chemicalEngineeringTechnology.degree',
    durationKey: 'academicsPage.chemicalEngineeringTechnology.duration',
    descriptionKey: 'academicsPage.chemicalEngineeringTechnology.description',
    curriculumKeys: ['academicsPage.chemicalEngineeringTechnology.curriculum.0', 'academicsPage.chemicalEngineeringTechnology.curriculum.1', 'academicsPage.chemicalEngineeringTechnology.curriculum.2', 'academicsPage.chemicalEngineeringTechnology.curriculum.3', 'academicsPage.chemicalEngineeringTechnology.curriculum.4'],
    careersKeys: ['academicsPage.chemicalEngineeringTechnology.careers.0', 'academicsPage.chemicalEngineeringTechnology.careers.1', 'academicsPage.chemicalEngineeringTechnology.careers.2'],
    color: 'from-pink-500 to-pink-600'
  },
  {
    icon: Cog,
    nameKey: 'academicsPage.weldingFabricationTechnology.name',
    degreeKey: 'academicsPage.weldingFabricationTechnology.degree',
    durationKey: 'academicsPage.weldingFabricationTechnology.duration',
    descriptionKey: 'academicsPage.weldingFabricationTechnology.description',
    curriculumKeys: ['academicsPage.weldingFabricationTechnology.curriculum.0', 'academicsPage.weldingFabricationTechnology.curriculum.1', 'academicsPage.weldingFabricationTechnology.curriculum.2', 'academicsPage.weldingFabricationTechnology.curriculum.3', 'academicsPage.weldingFabricationTechnology.curriculum.4'],
    careersKeys: ['academicsPage.weldingFabricationTechnology.careers.0', 'academicsPage.weldingFabricationTechnology.careers.1', 'academicsPage.weldingFabricationTechnology.careers.2'],
    color: 'from-yellow-500 to-yellow-600'
  }
];

export default function AcademicsPage() {
  const [pageLoading, setPageLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    // Simulate data fetching
    const timer = setTimeout(() => {
      setPageLoading(false);
    }, 1500); // Load for 1.5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        titleKey="pageHeader.academics.title"
        subtitleKey="pageHeader.academics.subtitle"
        backgroundImage="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&q=80"
      />
      
      {pageLoading ? (
        <ContentLoader />
      ) : (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('academicsPage.introText')}
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {programs.map((program, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group"
                >
                  <div className={`h-2 bg-gradient-to-r ${program.color}`} />
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${program.color} rounded-full group-hover:scale-110 transition-transform`}>
                        <program.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-teal-600">{t(program.degreeKey)}</p>
                        <p className="text-sm text-gray-600">{t(program.durationKey)}</p>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{t(program.nameKey)}</h3>
                    <p className="text-gray-600 mb-6">{t(program.descriptionKey)}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Core Curriculum</h4>
                      <div className="flex flex-wrap gap-2">
                        {program.curriculumKeys.map((courseKey, idx) => (
                          <span 
                            key={idx}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                          >
                            {t(courseKey)}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Career Paths</h4>
                      <div className="flex flex-wrap gap-2">
                        {program.careersKeys.map((careerKey, idx) => (
                          <span 
                            key={idx}
                            className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {t(careerKey)}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <Link to="/admissions" className={`w-full bg-gradient-to-r ${program.color} hover:opacity-90 text-white px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 text-center`}>
                      {t('academicsPage.applyNow')}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      
      {!pageLoading && (
        <section className="py-20 bg-gradient-to-br from-teal-600 to-purple-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">{t('academicsPage.whyChooseSUTProgramsTitle')}</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-10">
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <p className="text-teal-100">{t('academicsPage.industryCollaboration')}</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <p className="text-teal-100">{t('academicsPage.researchLabs')}</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">95%</div>
                <p className="text-teal-100">{t('academicsPage.placementRate')}</p>
              </div>
            </div>
            <Link to="/admissions" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              {t('academicsPage.applyNow')}
            </Link>
          </div>
        </section>
      )}
      
      <Footer />
    </div>
  );
}