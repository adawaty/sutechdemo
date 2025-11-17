import { BrowserRouter as Router, Routes, Route } from "react-router";
import { useState } from "react";
import HomePage from "@/react-app/pages/Home";
import AboutPage from "@/react-app/pages/About";
import AdmissionsPage from "@/react-app/pages/Admissions";
import AcademicsPage from "@/react-app/pages/Academics";
import ResearchPage from "@/react-app/pages/Research";
import PartnersPage from "@/react-app/pages/Partners";
import CampusLifePage from "@/react-app/pages/CampusLife";
import ContactPage from "@/react-app/pages/Contact";
import LeadershipPage from "@/react-app/pages/Leadership";
import AcademicTeamPage from "@/react-app/pages/AcademicTeam";
import RegistrarPage from "@/react-app/pages/Registrar";
import InnovationPage from "@/react-app/pages/Innovation";
import EventsPage from "@/react-app/pages/Events";
import UniversityPreloader from "@/react-app/components/UniversityPreloader";
import { I18nextProvider, useTranslation } from 'react-i18next'; // Import I18nextProvider and useTranslation
import i18n from './i18n'; // Import i18n configuration

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { i18n: i18nInstance } = useTranslation(); // Use useTranslation to access i18n instance

  const handlePreloaderLoaded = () => {
    setIsLoading(false);
  };

  // Set document direction based on current language
  document.documentElement.dir = i18nInstance.dir();

  return (
    <I18nextProvider i18n={i18n}>
      {isLoading && <UniversityPreloader onLoaded={handlePreloaderLoaded} />}
      {!isLoading && (
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/campus-life" element={<CampusLifePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/leadership" element={<LeadershipPage />} />
            <Route path="/academic-team" element={<AcademicTeamPage />} />
            <Route path="/registrar" element={<RegistrarPage />} />
            <Route path="/innovation" element={<InnovationPage />} />
            <Route path="/events" element={<EventsPage />} />
          </Routes>
        </Router>
      )}
    </I18nextProvider>
  );
}