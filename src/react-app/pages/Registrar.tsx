import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';

export default function RegistrarPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        title="Registrar"
        subtitle="Your guide to academic records and policies"
        backgroundImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Registrar Services</h2>
          <p className="text-lg text-gray-600 mb-8">
            Here you can find information regarding academic calendars, course registration, transcripts, 
            degree verification, and student records. Our team is dedicated to supporting your academic journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all">
              Contact Registrar
            </a>
            <a href="#" className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-full font-semibold transition-all">
              View Academic Calendar
            </a>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}