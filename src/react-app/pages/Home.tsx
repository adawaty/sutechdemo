import Header from '@/react-app/components/Header';
import Hero from '@/react-app/components/Hero';
import DegreeSection from '@/react-app/components/DegreeSection';
import AIEducation from '@/react-app/components/AIEducation';
import FieldsOfStudy from '@/react-app/components/FieldsOfStudy';
import Campus from '@/react-app/components/Campus';
import Excellence from '@/react-app/components/Excellence';
import StatsSection from '@/react-app/components/StatsSection';
import BrochureForm from '@/react-app/components/BrochureForm';
import Footer from '@/react-app/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <DegreeSection />
      <AIEducation />
      <FieldsOfStudy />
      <Campus />
      <Excellence />
      <StatsSection />
      <BrochureForm />
      <Footer />
    </div>
  );
}
