import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import AboutPage from "@/react-app/pages/About";
import AdmissionsPage from "@/react-app/pages/Admissions";
import ProgramsPage from "@/react-app/pages/Programs";
import ResearchPage from "@/react-app/pages/Research";
import PartnershipsPage from "@/react-app/pages/Partnerships";
import CampusLifePage from "@/react-app/pages/CampusLife";
import ContactPage from "@/react-app/pages/Contact";
import LeadershipPage from "@/react-app/pages/Leadership";
import AcademicTeamPage from "@/react-app/pages/AcademicTeam";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/partnerships" element={<PartnershipsPage />} />
        <Route path="/campus-life" element={<CampusLifePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
        <Route path="/academic-team" element={<AcademicTeamPage />} />
      </Routes>
    </Router>
  );
}
