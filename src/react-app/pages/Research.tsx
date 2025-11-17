import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Microscope, Rocket, Lightbulb, Award } from 'lucide-react';
import { Link } from 'react-router';

const researchCenters = [
  {
    name: 'Center for Artificial Intelligence Research',
    description: 'Advanced research in machine learning, deep learning, and AI applications across industries',
    focus: ['Neural Networks', 'Computer Vision', 'NLP', 'Reinforcement Learning'],
    funding: '$2.5M',
    publications: '150+ papers',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'
  },
  {
    name: 'Sustainable Energy Laboratory',
    description: 'Pioneering renewable energy technologies and smart grid solutions for sustainable future',
    focus: ['Solar Energy', 'Wind Power', 'Energy Storage', 'Smart Grids'],
    funding: '$3.2M',
    publications: '120+ papers',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80'
  },
  {
    name: 'Robotics & Automation Institute',
    description: 'Developing next-generation robots and automation systems for manufacturing and services',
    focus: ['Autonomous Robots', 'Industrial Automation', 'Human-Robot Interaction', 'Drones'],
    funding: '$2.8M',
    publications: '100+ papers',
    image: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=800&q=80'
  },
  {
    name: 'Advanced Materials Research Center',
    description: 'Innovative materials science research for aerospace, electronics, and biomedical applications',
    focus: ['Nanomaterials', 'Composites', 'Biomaterials', 'Smart Materials'],
    funding: '$2.0M',
    publications: '90+ papers',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80'
  },
  {
    name: 'Cybersecurity Research Lab',
    description: 'Protecting digital infrastructure through cutting-edge security research and solutions',
    focus: ['Network Security', 'Cryptography', 'Blockchain', 'Threat Detection'],
    funding: '$1.8M',
    publications: '80+ papers',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80'
  },
  {
    name: 'Biomedical Engineering Research Group',
    description: 'Medical device innovation and healthcare technology development',
    focus: ['Medical Devices', 'Tissue Engineering', 'Bioimaging', 'Healthcare AI'],
    funding: '$2.2M',
    publications: '95+ papers',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80'
  },
  {
    name: 'Industrial Safety & Environmental Research',
    description: 'Research on safety protocols, risk management, and environmental protection in industrial settings.',
    focus: ['Occupational Safety', 'Risk Assessment', 'Environmental Regulations', 'Hazard Management'],
    funding: '$1.5M',
    publications: '70+ papers',
    image: 'https://images.unsplash.com/photo-1581092911881-019232391122?w=800&q=80'
  },
  {
    name: 'Chemical Engineering Research Unit',
    description: 'Advanced research in chemical processes, materials, and sustainable chemical technologies.',
    focus: ['Process Design', 'Catalysis', 'Green Chemistry', 'Biochemical Engineering'],
    funding: '$1.9M',
    publications: '85+ papers',
    image: 'https://images.unsplash.com/photo-1532187863566-249267f2174d?w=800&q=80'
  }
];

const achievements = [
  {
    icon: Award,
    title: 'Best Innovation Award',
    description: 'National Technology Excellence Awards 2024',
    year: '2024'
  },
  {
    icon: Rocket,
    title: '15 Patents Filed',
    description: 'Breakthrough technologies patented this year',
    year: '2024'
  },
  {
    icon: Microscope,
    title: 'Top 10 Research University',
    description: 'Ranked in engineering research output',
    year: '2024'
  },
  {
    icon: Lightbulb,
    title: '5 Startups Incubated',
    description: 'Student-led tech ventures launched',
    year: '2024'
  }
];

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Research & Innovation"
        subtitle="Advancing knowledge through cutting-edge research"
        backgroundImage="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Research Excellence</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              PTU's research programs drive innovation and technological advancement, 
              addressing global challenges and creating solutions for tomorrow's world. 
              We encourage publication and further academic growth through grants, research programs, and workshops.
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
                <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{achievement.description}</p>
                <span className="text-teal-600 font-semibold">{achievement.year}</span>
              </div>
            ))}
          </div>
          
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Research Centers</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {researchCenters.map((center, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={center.image}
                      alt={center.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{center.name}</h3>
                    <p className="text-gray-600 mb-6">{center.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Research Focus</h4>
                      <div className="flex flex-wrap gap-2">
                        {center.focus.map((area, idx) => (
                          <span 
                            key={idx}
                            className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                      <div>
                        <p className="text-sm text-gray-600">Annual Funding</p>
                        <p className="font-bold text-teal-600">{center.funding}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Publications</p>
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
          <h2 className="text-4xl font-bold mb-6">Student Research Opportunities</h2>
          <p className="text-xl mb-8 opacity-90">
            Undergraduate students can participate in cutting-edge research projects, 
            working alongside faculty and graduate students on real-world challenges.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <p className="text-teal-100">Student Researchers</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <p className="text-teal-100">Active Projects</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">$14M</div>
              <p className="text-teal-100">Research Funding</p>
            </div>
          </div>
          <Link to="/innovation" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            Explore Research Opportunities
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}