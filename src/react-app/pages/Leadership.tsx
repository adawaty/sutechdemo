import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import TeamMemberCard from '@/react-app/components/TeamMemberCard';

// Import local images
import hananImage from '@/react-app/assets/hanan.jpg';
import ahmedImage from '@/react-app/assets/ahmed.jpg'; 
import shimaeImage from '@/react-app/assets/shimae.jpg';
// import leadershipHeaderBg from '@/react-app/assets/unnamed(875).png'; // Removed unused import
import leaderPlaceholder1 from '@/react-app/assets/unnamed(565).png'; // New placeholder image
import leaderPlaceholder2 from '@/react-app/assets/unnamed(460).png'; // New placeholder image
import leaderPlaceholder3 from '@/react-app/assets/unnamed(402).png'; // New placeholder image


const leaders = [
  {
    name: 'Ms. Hanan ElRihany',
    title: 'CEO of Elsewedy ED Tech',
    bio: 'Ms. ElRihany leads Elsewedy ED Tech with a vision to transform education through innovative technology and strategic partnerships, driving the university towards global recognition.',
    image: hananImage,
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
    name: 'Prof. Ahmed Hassan Yousef',
    title: 'President',
    bio: 'Prof. Ahmed Hassan Yousef is an accomplished academic leader with extensive experience in informatics, software engineering, and educational innovation. He previously held the position of Vice President at Egypt University of Informatics and served as Dean of Information Technology and Computer Science at Nile University. Prof. Yousef is also a recognized professor at Ain Shams University and actively involved with industry and academic committees, ensuring the university\'s programs align with both national and international standards.',
    image: ahmedImage,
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
    name: 'Mrs. Shimae Khamis',
    title: 'Secretary General',
    bio: 'Mrs. Shimae Khamis is responsible for governance and administrative excellence at the university and plays a prominent role in promoting new academic programs and student life initiatives. Mrs. Khamis has a background with Newgiza University and actively supports outreach and operational leadership across university functions.',
    image: shimaeImage,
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
    name: 'Eng. Ahmed ElSewedy',
    title: 'Chairman of the University’s Board of Trustees',
    bio: 'Eng. Ahmed ElSewedy is the Chairman of the University’s Board of Trustees, bringing significant industry leadership and strategic vision to SUT.',
    image: leaderPlaceholder1, // Using new placeholder image
    email: 'a.elsewedy@sut.edu.eg',
  },
  {
    name: 'Eng. Wael Hamdy',
    title: 'Senior Vice President of Elsewedy Electric',
    bio: 'Eng. Wael Hamdy serves as the Senior Vice President of Elsewedy Electric, contributing valuable industrial expertise and strategic direction to the university.',
    image: leaderPlaceholder2, // Using new placeholder image
    email: 'w.hamdy@sut.edu.eg',
  },
  {
    name: 'Dr. Ahmed Radwan',
    title: 'Dean of Arts and Design',
    bio: 'Dr. Radwan leads the Faculty of Arts and Design, fostering creativity and innovation in design engineering, digital arts, and architectural studies.',
    image: leaderPlaceholder3, // Using new placeholder image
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
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&q=80', // Keeping existing placeholder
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
        pageType="leadership" // Added pageType prop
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