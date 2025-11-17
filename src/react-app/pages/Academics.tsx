import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Brain, Zap, Leaf, Palette, Cog, Code, Shield, Factory, FlaskConical } from 'lucide-react';
import { Link } from 'react-router';
import { useState, useEffect } from 'react'; // Import useState and useEffect
import ContentLoader from '@/react-app/components/ContentLoader'; // Import ContentLoader

const programs = [
  {
    icon: Brain,
    name: 'Artificial Intelligence & Computer Engineering',
    degree: 'B.Tech in AI & CE',
    duration: '4 Years',
    description: 'Master the foundations of AI, deep learning, natural language processing, and computer vision. Build intelligent systems that solve real-world problems.',
    curriculum: ['Neural Networks', 'Deep Learning', 'NLP', 'Computer Vision', 'Reinforcement Learning', 'Software Engineering'],
    careers: ['AI Engineer', 'Machine Learning Scientist', 'Data Scientist', 'Software Developer'],
    color: 'from-teal-500 to-teal-600'
  },
  {
    icon: Palette,
    name: 'Art and Design Technology',
    degree: 'B.Tech in ADT',
    duration: '4 Years',
    description: 'Blend creativity with design engineering, digital arts, and architecture. Focus on product design, animation, media, and visual design.',
    curriculum: ['Design Engineering', 'Digital Arts', 'Architecture', 'Product Design', 'Animation & Media'],
    careers: ['Design Engineer', 'Digital Artist', 'Architectural Designer', 'Product Designer'],
    color: 'from-coral-500 to-coral-600'
  },
  {
    icon: Zap,
    name: 'Electrical & Electronic Engineering Technology',
    degree: 'B.Tech in EEET',
    duration: '4 Years',
    description: 'Study power systems, electronics, control systems, and embedded systems. Design solutions for energy and electronics challenges with Power and Electronic Tracks.',
    curriculum: ['Circuit Theory', 'Power Systems', 'Electronics', 'Control Systems', 'Embedded Systems', 'VLSI Design'],
    careers: ['Electrical Engineer', 'Power Systems Engineer', 'Electronics Designer'],
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Leaf,
    name: 'Environmental Engineering Technology',
    degree: 'B.Tech in EET',
    duration: '4 Years',
    description: 'Focus on sustainable solutions, water treatment, air quality, and environmental impact assessment. Build a greener future, including industrial safety.',
    curriculum: ['Water Treatment', 'Air Quality', 'Waste Management', 'Environmental Impact', 'Sustainability', 'Industrial Safety'],
    careers: ['Environmental Engineer', 'Sustainability Consultant', 'Water Resources Engineer', 'Safety Officer'],
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Code,
    name: 'Information Technology',
    degree: 'B.Tech in IT',
    duration: '4 Years',
    description: 'Comprehensive program covering software development, algorithms, data structures, and system design. Prepare for diverse tech industry roles.',
    curriculum: ['Data Structures', 'Algorithms', 'Software Engineering', 'Web Development', 'Cloud Computing', 'Database Management'],
    careers: ['Software Engineer', 'Full Stack Developer', 'Systems Architect', 'IT Consultant'],
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    icon: Shield,
    name: 'Network and Cyber Security Technology',
    degree: 'B.Tech in NCST',
    duration: '4 Years',
    description: 'Protect digital infrastructure through cutting-edge security research and solutions. Focus on network security, cryptography, and threat intelligence.',
    curriculum: ['Network Security', 'Cryptography', 'Ethical Hacking', 'Digital Forensics', 'Cyber Law'],
    careers: ['Cybersecurity Analyst', 'Network Engineer', 'Security Consultant'],
    color: 'from-gray-700 to-gray-800'
  },
  {
    icon: Factory,
    name: 'Industrial Safety & Environmental Engineering',
    degree: 'B.Tech in ISEE',
    duration: '4 Years',
    description: 'Specialized program focusing on safety protocols, risk management, and environmental protection in industrial settings.',
    curriculum: ['Occupational Safety', 'Risk Assessment', 'Environmental Regulations', 'Hazard Management', 'Ergonomics'],
    careers: ['Industrial Safety Engineer', 'Environmental Health Specialist', 'Compliance Officer'],
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: FlaskConical,
    name: 'Chemical Engineering Technology',
    degree: 'B.Tech in CET',
    duration: '4 Years',
    description: 'Apply principles of chemistry, biology, physics, and math to solve problems involving the production or use of chemicals, fuel, drugs, food, and more.',
    curriculum: ['Process Design', 'Thermodynamics', 'Reaction Engineering', 'Separation Processes', 'Materials Science'],
    careers: ['Chemical Engineer', 'Process Engineer', 'Materials Scientist'],
    color: 'from-pink-500 to-pink-600'
  },
  {
    icon: Cog,
    name: 'Welding & Fabrication Technology',
    degree: 'B.Tech in WFT',
    duration: '4 Years',
    description: 'Hands-on training in advanced welding techniques, metal fabrication, and quality control for various industries.',
    curriculum: ['Welding Processes', 'Metal Fabrication', 'Material Science', 'Quality Control', 'CAD/CAM'],
    careers: ['Welding Engineer', 'Fabrication Specialist', 'Quality Inspector'],
    color: 'from-yellow-500 to-yellow-600'
  }
];

export default function AcademicsPage() {
  const [pageLoading, setPageLoading] = useState(true);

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
        title="Academic Programs"
        subtitle="Innovative B.Tech programs designed for the future"
        backgroundImage="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&q=80"
      />
      
      {pageLoading ? (
        <ContentLoader />
      ) : (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                SUT offers comprehensive 4-year Bachelor of Technology (B.Tech) degrees and is expanding into graduate and continuing education programs. All programs combine theoretical knowledge with 60% hands-on experience, industry partnerships, and cutting-edge research opportunities, integrating artificial intelligence concepts and practical laboratory work.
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
                        <p className="text-sm font-semibold text-teal-600">{program.degree}</p>
                        <p className="text-sm text-gray-600">{program.duration}</p>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.name}</h3>
                    <p className="text-gray-600 mb-6">{program.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Core Curriculum</h4>
                      <div className="flex flex-wrap gap-2">
                        {program.curriculum.map((course, idx) => (
                          <span 
                            key={idx}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Career Paths</h4>
                      <div className="flex flex-wrap gap-2">
                        {program.careers.map((career, idx) => (
                          <span 
                            key={idx}
                            className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {career}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <Link to="/admissions" className={`w-full bg-gradient-to-r ${program.color} hover:opacity-90 text-white px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 text-center`}>
                      Apply Now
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
            <h2 className="text-4xl font-bold mb-6">Why Choose SUT Programs?</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-10">
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <p className="text-teal-100">Industry Collaboration</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <p className="text-teal-100">Research Labs</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">95%</div>
                <p className="text-teal-100">Placement Rate</p>
              </div>
            </div>
            <Link to="/admissions" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Apply Now
            </Link>
          </div>
        </section>
      )}
      
      <Footer />
    </div>
  );
}