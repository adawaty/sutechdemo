import Header from '@/react-app/components/Header';
import Hero from '@/react-app/components/Hero';
import QuickAccess from '@/react-app/components/QuickAccess';
import AcademicProgramsOverview from '@/react-app/components/AcademicProgramsOverview';
import AdmissionCriteriaSection from '@/react-app/components/AdmissionCriteriaSection';
import InnovationCenterSection from '@/react-app/components/InnovationCenterSection';
import UpcomingEventsSection from '@/react-app/components/UpcomingEventsSection';
import StrategicPartnershipsSection from '@/react-app/components/StrategicPartnershipsSection';
import TestimonialsSection from '@/react-app/components/TestimonialsSection';
import AchievementsSection from '@/react-app/components/AchievementsSection';
import HomepageCampusLife from '@/react-app/components/HomepageCampusLife';
import NewsAnnouncementsSection from '@/react-app/components/NewsAnnouncementsSection';
import HomepageContactSection from '@/react-app/components/HomepageContactSection';
import Footer from '@/react-app/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <QuickAccess />
      <AcademicProgramsOverview />
      <AdmissionCriteriaSection />
      <InnovationCenterSection />
      <UpcomingEventsSection />
      <StrategicPartnershipsSection />
      <TestimonialsSection />
      <AchievementsSection />
      <HomepageCampusLife />
      <NewsAnnouncementsSection />
      <HomepageContactSection />
      <Footer />
    </div>
  );
}