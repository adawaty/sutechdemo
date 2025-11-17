import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Calendar, FileText, Mail, BookOpen, Newspaper } from 'lucide-react';
import { Link } from 'react-router';

export default function RegistrarPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Registrar's Office"
        subtitle="Your essential resource for academic records and policies"
        backgroundImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Welcome to the Registrar's Office</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The Registrar's Office is committed to providing efficient and accurate services to students, faculty, and alumni. We manage academic records, course registration, degree verification, and ensure compliance with university policies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {/* Registration */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Registration</h3>
              <p className="text-gray-600 mb-4">
                Find information on course registration dates, steps, and deadlines for all academic terms.
              </p>
              <Link to="#" className="text-teal-600 font-semibold hover:text-teal-700 transition-colors">
                View Registration Guide
              </Link>
            </div>

            {/* Records & Transcripts */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Records & Transcripts</h3>
              <p className="text-gray-600 mb-4">
                Request official transcripts, verify degrees, and access your academic records securely.
              </p>
              <Link to="#" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                Request Transcripts
              </Link>
            </div>

            {/* Academic Calendar */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Academic Calendar</h3>
              <p className="text-gray-600 mb-4">
                Stay informed about important academic dates, holidays, and examination periods.
              </p>
              <Link to="#" className="text-coral-600 font-semibold hover:text-coral-700 transition-colors">
                View Calendar
              </Link>
            </div>

            {/* Forms & Documents */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Forms & Documents</h3>
              <p className="text-gray-600 mb-4">
                Access frequently used forms for academic petitions, withdrawals, and other requests.
              </p>
              <Link to="#" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Download Forms
              </Link>
            </div>

            {/* News & Announcements */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <Newspaper className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">News & Announcements</h3>
              <p className="text-gray-600 mb-4">
                Latest updates and important announcements from the Registrar's Office.
              </p>
              <Link to="/events" className="text-green-600 font-semibold hover:text-green-700 transition-colors">
                View All News
              </Link>
            </div>

            {/* Contact Info */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Contact Information</h3>
              <p className="text-gray-600 mb-4">
                Reach out to our team for personalized assistance and inquiries.
              </p>
              <Link to="/contact" className="text-yellow-600 font-semibold hover:text-yellow-700 transition-colors">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Need Further Assistance?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
              Our dedicated team is here to support you. Don't hesitate to reach out with any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all">
                Contact Registrar
              </Link>
              <a href="#" className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-full font-semibold transition-all">
                Student Portal
              </a>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}