import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Brain, Cpu, Zap, Leaf, Palette, Building, Cog, Database } from 'lucide-react';

const programs = [
  {
    icon: Brain,
    name: 'Artificial Intelligence & Machine Learning',
    degree: 'B.Tech in AI & ML',
    duration: '4 Years',
    description: 'Master the foundations of AI, deep learning, natural language processing, and computer vision. Build intelligent systems that solve real-world problems.',
    curriculum: ['Neural Networks', 'Deep Learning', 'NLP', 'Computer Vision', 'Reinforcement Learning'],
    careers: ['AI Engineer', 'Machine Learning Scientist', 'Data Scientist'],
    color: 'from-teal-500 to-teal-600'
  },
  {
    icon: Cpu,
    name: 'Computer Science & Engineering',
    degree: 'B.Tech in CSE',
    duration: '4 Years',
    description: 'Comprehensive program covering software development, algorithms, data structures, and system design. Prepare for diverse tech industry roles.',
    curriculum: ['Data Structures', 'Algorithms', 'Software Engineering', 'Web Development', 'Cloud Computing'],
    careers: ['Software Engineer', 'Full Stack Developer', 'Systems Architect'],
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Zap,
    name: 'Electrical & Electronics Engineering',
    degree: 'B.Tech in EEE',
    duration: '4 Years',
    description: 'Study power systems, electronics, control systems, and embedded systems. Design solutions for energy and electronics challenges.',
    curriculum: ['Circuit Theory', 'Power Systems', 'Control Systems', 'Embedded Systems', 'VLSI Design'],
    careers: ['Electrical Engineer', 'Power Systems Engineer', 'Electronics Designer'],
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Leaf,
    name: 'Environmental Engineering',
    degree: 'B.Tech in Environmental Eng.',
    duration: '4 Years',
    description: 'Focus on sustainable solutions, water treatment, air quality, and environmental impact assessment. Build a greener future.',
    curriculum: ['Water Treatment', 'Air Quality', 'Waste Management', 'Environmental Impact', 'Sustainability'],
    careers: ['Environmental Engineer', 'Sustainability Consultant', 'Water Resources Engineer'],
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Palette,
    name: 'Design & Architecture Technology',
    degree: 'B.Tech in Design Engineering',
    duration: '4 Years',
    description: 'Blend creativity with technology in architectural design, digital fabrication, and sustainable building systems.',
    curriculum: ['Architectural Design', 'Digital Fabrication', 'Sustainable Architecture', 'BIM', 'Urban Planning'],
    careers: ['Design Engineer', 'Architect', 'Urban Designer'],
    color: 'from-coral-500 to-coral-600'
  },
  {
    icon: Building,
    name: 'Civil Engineering Technology',
    degree: 'B.Tech in Civil Engineering',
    duration: '4 Years',
    description: 'Master structural design, construction management, and infrastructure development for modern cities.',
    curriculum: ['Structural Analysis', 'Construction Management', 'Geotechnical Engineering', 'Transportation', 'Surveying'],
    careers: ['Civil Engineer', 'Structural Engineer', 'Construction Manager'],
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: Cog,
    name: 'Mechanical Engineering & Robotics',
    degree: 'B.Tech in Mechanical Eng.',
    duration: '4 Years',
    description: 'Design mechanical systems, robotics, and automation solutions for manufacturing and service industries.',
    curriculum: ['Thermodynamics', 'Machine Design', 'Robotics', 'Manufacturing', 'Automation'],
    careers: ['Mechanical Engineer', 'Robotics Engineer', 'Automation Specialist'],
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    icon: Database,
    name: 'Data Science & Analytics',
    degree: 'B.Tech in Data Science',
    duration: '4 Years',
    description: 'Transform data into insights using statistics, machine learning, and big data technologies.',
    curriculum: ['Statistics', 'Big Data', 'Data Mining', 'Visualization', 'Predictive Analytics'],
    careers: ['Data Scientist', 'Data Analyst', 'Business Intelligence Analyst'],
    color: 'from-pink-500 to-pink-600'
  }
];

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Academic Programs"
        subtitle="Innovative B.Tech programs designed for the future"
        backgroundImage="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              PTU offers comprehensive 4-year B.Tech programs that combine theoretical knowledge 
              with hands-on experience, industry partnerships, and cutting-edge research opportunities.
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
                  
                  <button className={`w-full bg-gradient-to-r ${program.color} hover:opacity-90 text-white px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105`}>
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gradient-to-br from-teal-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Why Choose PTU Programs?</h2>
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
          <button className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            Apply Now
          </button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
