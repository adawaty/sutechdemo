import headerDefaultBg from '@/react-app/assets/unnamed(995).png'; // Default header background
import headerAboutBg from '@/react-app/assets/unnamed(995).png'; // About page specific
import headerAcademicTeamBg from '@/react-app/assets/unnamed(097).png'; // Academic Team specific
import headerAcademicsBg from '@/react-app/assets/unnamed(458).png'; // Academics page specific
import headerAdmissionsBg from '@/react-app/assets/unnamed(095).png'; // Admissions page specific
import headerCampusLifeBg from '@/react-app/assets/unnamed(563).png'; // Campus Life page specific
import headerContactBg from '@/react-app/assets/unnamed(014).png'; // Contact page specific
import headerEventsBg from '@/react-app/assets/unnamed(605).png'; // Events page specific
import headerInnovationBg from '@/react-app/assets/unnamed(875).png'; // Innovation page specific
import headerLeadershipBg from '@/react-app/assets/unnamed(875).png'; // Leadership page specific
import headerPartnersBg from '@/react-app/assets/unnamed(875).png'; // Partners page specific
import headerRegistrarBg from '@/react-app/assets/unnamed(097).png'; // Registrar page specific
import headerResearchBg from '@/react-app/assets/unnamed(458).png'; // Research page specific

interface PageHeaderProps {
  title: string;
  subtitle: string;
  pageType?: string; // New prop to specify page type for dynamic background
}

const getBackgroundImage = (pageType?: string) => {
  switch (pageType) {
    case 'about': return headerAboutBg;
    case 'academic-team': return headerAcademicTeamBg;
    case 'academics': return headerAcademicsBg;
    case 'admissions': return headerAdmissionsBg;
    case 'campus-life': return headerCampusLifeBg;
    case 'contact': return headerContactBg;
    case 'events': return headerEventsBg;
    case 'innovation': return headerInnovationBg;
    case 'leadership': return headerLeadershipBg;
    case 'partners': return headerPartnersBg;
    case 'registrar': return headerRegistrarBg;
    case 'research': return headerResearchBg;
    default: return headerDefaultBg;
  }
};

export default function PageHeader({ title, subtitle, pageType }: PageHeaderProps) {
  const backgroundImage = getBackgroundImage(pageType);

  return (
    <div className="relative h-96 flex items-center justify-center mt-16 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${backgroundImage})`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-purple-900/70" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-white/90">
          {subtitle}
        </p>
      </div>
    </div>
  );
}