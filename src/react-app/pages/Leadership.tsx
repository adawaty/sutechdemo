import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import TeamMemberCard from '@/react-app/components/TeamMemberCard';

const leaders = [
  {
    name: 'Dr. Sarah Chen',
    title: 'President & Vice Chancellor',
    bio: 'Dr. Chen brings over 25 years of academic leadership and innovation to PTU. Her vision has transformed the university into a leading polytechnic institution recognized globally for excellence in technology education.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
    email: 's.chen@ptu.edu',
    qualifications: [
      'Ph.D. in Engineering Management, MIT',
      'M.Sc. in Computer Science, Stanford University',
      'B.Eng. in Electrical Engineering, UC Berkeley'
    ],
    research: [
      'Educational Technology Innovation',
      'STEM Leadership Development',
      'Industry-Academia Collaboration'
    ]
  },
  {
    name: 'Prof. Michael Anderson',
    title: 'Vice President for Academic Affairs',
    bio: 'Professor Anderson oversees all academic programs and curriculum development at PTU. His expertise in engineering education has shaped our innovative approach to technology-focused learning.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80',
    email: 'm.anderson@ptu.edu',
    qualifications: [
      'Ph.D. in Mechanical Engineering, Cambridge University',
      'M.Eng. in Robotics, ETH Zurich',
      'B.Sc. in Engineering Physics, Imperial College'
    ],
    research: [
      'Curriculum Innovation',
      'Advanced Manufacturing',
      'Engineering Pedagogy'
    ]
  },
  {
    name: 'Dr. Amina Patel',
    title: 'Dean of Research & Innovation',
    bio: 'Dr. Patel leads PTU\'s research initiatives and industry partnerships. Her work has brought millions in research funding and established PTU as a hub for technological innovation.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80',
    email: 'a.patel@ptu.edu',
    qualifications: [
      'Ph.D. in Artificial Intelligence, Oxford University',
      'M.Sc. in Data Science, Carnegie Mellon',
      'B.Tech. in Computer Engineering, IIT Delhi'
    ],
    research: [
      'Artificial Intelligence',
      'Machine Learning Applications',
      'Technology Transfer'
    ]
  },
  {
    name: 'Prof. James Wilson',
    title: 'Vice President for Student Affairs',
    bio: 'Professor Wilson ensures that PTU students receive comprehensive support throughout their academic journey. His student-centered approach has significantly improved retention and success rates.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80',
    email: 'j.wilson@ptu.edu',
    qualifications: [
      'Ed.D. in Higher Education Leadership, Harvard',
      'M.A. in Student Affairs, Columbia University',
      'B.A. in Psychology, Yale University'
    ],
    research: [
      'Student Success Strategies',
      'Campus Culture Development',
      'Mental Health in Higher Education'
    ]
  },
  {
    name: 'Dr. Elena Rodriguez',
    title: 'Chief Financial Officer',
    bio: 'Dr. Rodriguez manages PTU\'s financial operations and strategic planning. Her fiscal leadership has enabled significant infrastructure investments while maintaining financial sustainability.',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=80',
    email: 'e.rodriguez@ptu.edu',
    qualifications: [
      'Ph.D. in Finance, Wharton School',
      'MBA, INSEAD',
      'B.Sc. in Economics, LSE'
    ]
  },
  {
    name: 'Prof. David Kim',
    title: 'Director of International Programs',
    bio: 'Professor Kim oversees PTU\'s global engagement and international student programs. His work has established partnerships with leading universities worldwide.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    email: 'd.kim@ptu.edu',
    qualifications: [
      'Ph.D. in International Relations, Georgetown',
      'M.A. in Global Studies, NYU',
      'B.A. in Political Science, Seoul National University'
    ],
    research: [
      'International Education',
      'Cross-Cultural Learning',
      'Global University Partnerships'
    ]
  }
];

export default function LeadershipPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Leadership Team"
        subtitle="Meet the visionaries driving PTU's excellence and innovation"
        backgroundImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our leadership team brings together decades of experience in academia, research, and industry. 
              They are committed to advancing PTU's mission of delivering world-class polytechnic education 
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
