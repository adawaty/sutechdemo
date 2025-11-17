import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import TeamMemberCard from '@/react-app/components/TeamMemberCard';

const leaders = [
  {
    name: 'Ms. Hanan ElRihany',
    title: 'CEO of Elsewedy Edtech',
    bio: 'Ms. ElRihany leads Elsewedy Edtech with a vision to transform education through innovative technology and strategic partnerships, driving the university towards global recognition.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80', // Placeholder image
    email: 'h.elrihany@sut.edu.eg',
    qualifications: [
      'MBA, Harvard Business School',
      'B.Sc. in Business Administration'
    ],
    research: [
      'Educational Technology',
      'Strategic Management',
      'Innovation in Edtech'
    ]
  },
  {
    name: 'Prof. Ahmed Hassan',
    title: 'President',
    bio: 'Professor Hassan brings extensive academic and leadership experience, guiding the university\'s academic excellence and strategic growth as its President.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80', // Placeholder image
    email: 'a.hassan@sut.edu.eg',
    qualifications: [
      'Ph.D. in Engineering, University of Cambridge',
      'M.Sc. in Electrical Engineering, ETH Zurich',
      'B.Sc. in Engineering'
    ],
    research: [
      'Higher Education Leadership',
      'Engineering Education',
      'Sustainable Development'
    ]
  },
  {
    name: 'Ms. Shimae Khamis',
    title: 'Secretary General',
    bio: 'Ms. Khamis oversees the administrative and operational functions of the university, ensuring smooth and efficient processes across all departments.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80', // Placeholder image
    email: 's.khamis@sut.edu.eg',
    qualifications: [
      'M.A. in Public Administration',
      'B.A. in Business Management'
    ],
    research: [
      'Organizational Management',
      'Higher Education Administration'
    ]
  },
  {
    name: 'Dr. Ahmed Radwan',
    title: 'Dean of Arts and Design',
    bio: 'Dr. Radwan leads the Faculty of Arts and Design, fostering creativity and innovation in design engineering, digital arts, and architectural studies.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80', // Placeholder image
    email: 'a.radwan@sut.edu.eg',
    qualifications: [
      'Ph.D. in Design, Royal College of Art',
      'M.Arch., Architectural Association School of Architecture',
      'B.A. in Industrial Design'
    ],
    research: [
      'Sustainable Design',
      'Digital Fabrication',
      'User Experience Design'
    ]
  },
  {
    name: 'Dr. Mohamed Sobh',
    title: 'Dean of Engineering and Computer Science',
    bio: 'Dr. Sobh is at the helm of the Engineering and Computer Science faculty, driving advancements in AI, software engineering, and various engineering disciplines.',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&q=80', // Placeholder image
    email: 'm.sobh@sut.edu.eg',
    qualifications: [
      'Ph.D. in Computer Science, Stanford University',
      'M.S. in Artificial Intelligence, Carnegie Mellon',
      'B.Tech. in Computer Engineering'
    ],
    research: [
      'Artificial Intelligence',
      'Machine Learning',
      'Cybersecurity'
    ]
  }
];

export default function LeadershipPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Leadership Team"
        subtitle="Meet the visionaries driving SUT's excellence and innovation"
        backgroundImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our leadership team brings together decades of experience in academia, research, and industry. 
              They are committed to advancing SUT's mission of delivering world-class polytechnic education 
              and fostering innovation that shapes the future.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <TeamMemberCard {...leader} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}