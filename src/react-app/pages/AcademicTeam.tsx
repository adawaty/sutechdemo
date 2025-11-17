import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import TeamMemberCard from '@/react-app/components/TeamMemberCard';

// Import local images for academic team placeholders
// import academicTeamHeaderBg from '@/react-app/assets/unnamed(097).png'; // Removed unused import
import teamMember1 from '@/react-app/assets/unnamed(565).png';
import teamMember2 from '@/react-app/assets/unnamed(460).png';
import teamMember3 from '@/react-app/assets/unnamed(402).png';
import teamMember4 from '@/react-app/assets/unnamed(963).png';


const academicTeam = [
  {
    name: 'Dr. Robert Thompson',
    title: 'Professor & Head',
    department: 'AI & Computer Engineering',
    bio: 'Leading expert in artificial intelligence and machine learning with over 100 peer-reviewed publications. Dr. Thompson directs cutting-edge research in deep learning and natural language processing.',
    image: teamMember1, // Using new image
    email: 'r.thompson@ptu.edu',
    qualifications: [
      'Ph.D. in Computer Science, Stanford',
      'M.S. in Artificial Intelligence, MIT',
      'B.Tech. in Computer Engineering'
    ],
    research: [
      'Deep Learning',
      'Natural Language Processing',
      'Computer Vision'
    ]
  },
  {
    name: 'Prof. Lisa Martinez',
    title: 'Associate Professor',
    department: 'Electrical Engineering',
    bio: 'Renowned researcher in power systems and renewable energy. Professor Martinez has secured over $5M in research grants and leads several international collaborative projects.',
    image: teamMember2, // Using new image
    email: 'l.martinez@ptu.edu',
    qualifications: [
      'Ph.D. in Electrical Engineering, Caltech',
      'M.Eng. in Power Systems, TU Delft',
      'B.Sc. in Electrical Engineering'
    ],
    research: [
      'Renewable Energy Systems',
      'Smart Grids',
      'Power Electronics'
    ]
  },
  {
    name: 'Dr. Ahmed Hassan',
    title: 'Professor',
    department: 'Environmental Engineering',
    bio: 'Pioneer in sustainable engineering solutions with expertise in water treatment and environmental remediation. His innovations have been implemented in projects across three continents.',
    image: teamMember3, // Using new image
    email: 'a.hassan@ptu.edu',
    qualifications: [
      'Ph.D. in Environmental Engineering, UC Berkeley',
      'M.Sc. in Water Resources, TU Munich',
      'B.Eng. in Civil Engineering'
    ],
    research: [
      'Water Treatment Technologies',
      'Environmental Sustainability',
      'Climate Change Adaptation'
    ]
  },
  {
    name: 'Prof. Jennifer Lee',
    title: 'Associate Professor',
    department: 'Design & Architecture',
    bio: 'Award-winning designer and educator specializing in sustainable architecture and urban design. Her work has been featured in leading architecture publications worldwide.',
    image: teamMember4, // Using new image
    email: 'j.lee@ptu.edu',
    qualifications: [
      'Ph.D. in Architecture, Harvard GSD',
      'M.Arch., Yale School of Architecture',
      'B.A. in Design Studies'
    ],
    research: [
      'Sustainable Architecture',
      'Urban Design',
      'Digital Fabrication'
    ]
  },
  {
    name: 'Dr. Marcus Johnson',
    title: 'Assistant Professor',
    department: 'Robotics & Automation',
    bio: 'Emerging leader in robotics research with focus on autonomous systems and human-robot interaction. His work has applications in manufacturing, healthcare, and service industries.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80', // Keeping existing placeholder
    email: 'm.johnson@ptu.edu',
    qualifications: [
      'Ph.D. in Robotics, Carnegie Mellon',
      'M.S. in Mechanical Engineering, Georgia Tech',
      'B.Eng. in Mechatronics'
    ],
    research: [
      'Autonomous Systems',
      'Human-Robot Interaction',
      'Industrial Automation'
    ]
  },
  {
    name: 'Prof. Sophia Wang',
    title: 'Professor',
    department: 'Data Science & Analytics',
    bio: 'Leading data scientist with expertise in big data analytics and statistical modeling. Professor Wang has collaborated with Fortune 500 companies on data-driven innovation projects.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80', // Keeping existing placeholder
    email: 's.wang@ptu.edu',
    qualifications: [
      'Ph.D. in Statistics, Oxford University',
      'M.Sc. in Data Science, ETH Zurich',
      'B.Sc. in Mathematics'
    ],
    research: [
      'Big Data Analytics',
      'Predictive Modeling',
      'Business Intelligence'
    ]
  },
  {
    name: 'Dr. Carlos Ramirez',
    title: 'Associate Professor',
    department: 'Cybersecurity',
    bio: 'Cybersecurity expert with extensive experience in network security and cryptography. Dr. Ramirez advises government agencies and corporations on security strategy.',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&q=80', // Keeping existing placeholder
    email: 'c.ramirez@ptu.edu',
    qualifications: [
      'Ph.D. in Computer Security, Cambridge',
      'M.S. in Cryptography, MIT',
      'B.Tech. in Information Technology'
    ],
    research: [
      'Network Security',
      'Cryptography',
      'Threat Intelligence'
    ]
  },
  {
    name: 'Prof. Emily Brown',
    title: 'Assistant Professor',
    department: 'Materials Science',
    bio: 'Materials scientist focused on nanomaterials and advanced composites. Her research has led to several patents and commercial applications in aerospace and electronics.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80', // Keeping existing placeholder
    email: 'e.brown@ptu.edu',
    qualifications: [
      'Ph.D. in Materials Science, MIT',
      'M.Eng. in Nanotechnology, Imperial College',
      'B.Sc. in Chemistry'
    ],
    research: [
      'Nanomaterials',
      'Advanced Composites',
      'Biomaterials'
    ]
  },
  {
    name: 'Dr. Yuki Tanaka',
    title: 'Professor',
    department: 'Biomedical Engineering',
    bio: 'Biomedical engineer specializing in medical devices and tissue engineering. His innovations have improved patient outcomes in cardiovascular and orthopedic applications.',
    image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=800&q=80', // Keeping existing placeholder
    email: 'y.tanaka@ptu.edu',
    qualifications: [
      'Ph.D. in Biomedical Engineering, Johns Hopkins',
      'M.D., University of Tokyo',
      'B.Eng. in Mechanical Engineering'
    ],
    research: [
      'Medical Device Design',
      'Tissue Engineering',
      'Biomechanics'
    ]
  }
];

export default function AcademicTeamPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Academic Team"
        subtitle="World-class faculty advancing knowledge and innovation"
        pageType="academic-team" // Added pageType prop
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our distinguished faculty members are leaders in their fields, combining deep academic expertise 
              with practical industry experience. They are dedicated to nurturing the next generation of 
              engineers and technologists through innovative teaching and groundbreaking research.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {academicTeam.map((member, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <TeamMemberCard {...member} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gradient-to-br from-teal-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Join Our Faculty</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            We're always looking for exceptional educators and researchers to join our team
          </p>
          <button className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            View Open Positions
          </button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}