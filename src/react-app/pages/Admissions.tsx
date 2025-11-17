import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Calendar, FileText, DollarSign, GraduationCap, CheckCircle, Clock, User } from 'lucide-react';
import { Link } from 'react-router';

const admissionSteps = [
  {
    icon: FileText,
    title: 'Submit Application',
    description: 'Complete our online application form with your academic records and personal statement'
  },
  {
    icon: FileText,
    title: 'Upload Documents',
    description: 'Provide transcripts, test scores, recommendation letters, and required certificates'
  },
  {
    icon: CheckCircle,
    title: 'Application Review',
    description: 'Our admissions team carefully evaluates your application and qualifications'
  },
  {
    icon: GraduationCap,
    title: 'Entrance Assessment',
    description: 'Complete our technical aptitude test and interview process'
  },
  {
    icon: CheckCircle,
    title: 'Admission Decision',
    description: 'Receive your admission decision and enrollment information'
  },
  {
    icon: DollarSign,
    title: 'Enrollment & Payment',
    description: 'Confirm your enrollment and complete registration formalities'
  }
];

const keyDates = [
  { event: 'Application Opens', date: 'October 1, 2025' },
  { event: 'Application Deadline', date: 'March 15, 2026' },
  { event: 'Entrance Test', date: 'April 10-15, 2026' },
  { event: 'Results Announced', date: 'May 1, 2026' },
  { event: 'Enrollment Deadline', date: 'June 15, 2026' },
  { event: 'Orientation Week', date: 'August 20-25, 2026' },
  { event: 'Classes Begin', date: 'September 1, 2026' }
];

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Admissions"
        subtitle="Join the next generation of technology leaders"
        backgroundImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Admission Process</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our comprehensive admission process ensures we select motivated students 
              who are ready to excel in our rigorous technology programs. Prospective students can apply through an online portal.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {admissionSteps.map((step, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-sm font-semibold text-teal-600 mb-2">Step {index + 1}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="bg-gradient-to-br from-teal-600 to-purple-600 text-white p-10 rounded-2xl shadow-2xl">
              <div className="flex items-center space-x-3 mb-6">
                <Calendar className="w-8 h-8" />
                <h2 className="text-3xl font-bold">Important Dates</h2>
              </div>
              <div className="space-y-4">
                {keyDates.map((item, index) => (
                  <div 
                    key={index}
                    className="flex justify-between items-center pb-4 border-b border-white/20 last:border-0"
                  >
                    <span className="font-semibold">{item.event}</span>
                    <span className="text-teal-100">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Admission Requirements</h2>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Academic Excellence</p>
                    <p className="text-gray-600">Strong academic record with minimum 75% in science and mathematics</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">English Proficiency</p>
                    <p className="text-gray-600">TOEFL (80+) or IELTS (6.5+) for international students</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Entrance Examination</p>
                    <p className="text-gray-600">Pass PTU's technical aptitude assessment</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Personal Statement</p>
                    <p className="text-gray-600">Compelling essay demonstrating passion for technology</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Recommendations</p>
                    <p className="text-gray-600">Two letters from teachers or mentors</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-coral-50 to-purple-50 rounded-2xl p-12 mb-20">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <DollarSign className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Tuition Fees</h3>
                <p className="text-3xl font-bold text-teal-600 mb-2">$15,000</p>
                <p className="text-gray-600">per academic year</p>
              </div>
              
              <div className="text-center">
                <GraduationCap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Scholarships</h3>
                <p className="text-3xl font-bold text-purple-600 mb-2">Up to 75%</p>
                <p className="text-gray-600">merit-based awards, including a broad range of options for those in financial difficulty.</p>
              </div>
              
              <div className="text-center">
                <Clock className="w-12 h-12 text-coral-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Program Duration</h3>
                <p className="text-3xl font-bold text-coral-600 mb-2">4 Years</p>
                <p className="text-gray-600">B.Tech degree</p>
              </div>
            </div>
            
            <div className="text-center">
              <Link to="/admissions" className="bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg text-lg">
                Apply Now
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">For Current Students</h2>
            <p className="text-lg text-gray-600 text-center mb-8 max-w-3xl mx-auto">
              Current students have access to a dedicated portal for course information, academic records, 
              transcripts, schedules, and registrar policies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all flex items-center justify-center space-x-2">
                <User className="w-5 h-5" />
                <span>Student Portal</span>
              </a>
              <Link to="/registrar" className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-full font-semibold transition-all flex items-center justify-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>Registrar Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Have Questions?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Our admissions team is here to help you through every step of the application process
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all">
              Contact Admissions
            </Link>
            <Link to="/campus-life" className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-full font-semibold transition-all">
              Schedule Campus Visit
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}