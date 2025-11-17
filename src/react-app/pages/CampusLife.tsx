import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PageHeader from '@/react-app/components/PageHeader';
import { Users, Trophy, Music, Heart, BookOpen, Coffee, Activity } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

const clubs = [
  { nameKey: 'campusLifePage.roboticsClub.name', categoryKey: 'campusLifePage.roboticsClub.category', membersKey: 'campusLifePage.roboticsClub.members' },
  { nameKey: 'campusLifePage.aiMlSociety.name', categoryKey: 'campusLifePage.aiMlSociety.category', membersKey: 'campusLifePage.aiMlSociety.members' },
  { nameKey: 'campusLifePage.codingClub.name', categoryKey: 'campusLifePage.codingClub.category', membersKey: 'campusLifePage.codingClub.members' },
  { nameKey: 'campusLifePage.dramaSociety.name', categoryKey: 'campusLifePage.dramaSociety.category', membersKey: 'campusLifePage.dramaSociety.members' },
  { nameKey: 'campusLifePage.musicBand.name', categoryKey: 'campusLifePage.musicBand.category', membersKey: 'campusLifePage.musicBand.members' },
  { nameKey: 'campusLifePage.photographyClub.name', categoryKey: 'campusLifePage.photographyClub.category', membersKey: 'campusLifePage.photographyClub.members' },
  { nameKey: 'campusLifePage.danceTeam.name', categoryKey: 'campusLifePage.danceTeam.category', membersKey: 'campusLifePage.danceTeam.members' },
  { nameKey: 'campusLifePage.entrepreneurshipCell.name', categoryKey: 'campusLifePage.entrepreneurshipCell.category', membersKey: 'campusLifePage.entrepreneurshipCell.members' },
  { nameKey: 'campusLifePage.environmentalClub.name', categoryKey: 'campusLifePage.environmentalClub.category', membersKey: 'campusLifePage.environmentalClub.members' },
  { nameKey: 'campusLifePage.literarySociety.name', categoryKey: 'campusLifePage.literarySociety.category', membersKey: 'campusLifePage.literarySociety.members' },
  { nameKey: 'campusLifePage.sportsCommittee.name', categoryKey: 'campusLifePage.sportsCommittee.category', membersKey: 'campusLifePage.sportsCommittee.members' },
  { nameKey: 'campusLifePage.debateClub.name', categoryKey: 'campusLifePage.debateClub.category', membersKey: 'campusLifePage.debateClub.members' }
];

const facilities = [
  {
    icon: BookOpen,
    nameKey: 'campusLifePage.modernLibrary.name',
    descriptionKey: 'campusLifePage.modernLibrary.description',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=80'
  },
  {
    icon: Trophy,
    nameKey: 'campusLifePage.sportsComplex.name',
    descriptionKey: 'campusLifePage.sportsComplex.description',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80'
  },
  {
    icon: Coffee,
    nameKey: 'campusLifePage.studentCenter.name',
    descriptionKey: 'campusLifePage.studentCenter.description',
    image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80'
  },
  {
    icon: Heart,
    nameKey: 'campusLifePage.healthWellness.name',
    descriptionKey: 'campusLifePage.healthWellness.description',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80'
  },
  {
    icon: Users,
    nameKey: 'campusLifePage.dormitories.name',
    descriptionKey: 'campusLifePage.dormitories.description',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80'
  },
  {
    icon: Music,
    nameKey: 'campusLifePage.auditorium.name',
    descriptionKey: 'campusLifePage.auditorium.description',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
  }
];

export default function CampusLifePage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageHeader 
        titleKey="pageHeader.campusLife.title"
        subtitleKey="pageHeader.campusLife.subtitle"
        backgroundImage="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&q=80"
      />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('campusLifePage.experienceSUTLifeTitle')}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('campusLifePage.experienceSUTLifeSubtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {facilities.map((facility, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={facility.image}
                    alt={t(facility.nameKey)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full mb-4">
                    <facility.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{t(facility.nameKey)}</h3>
                  <p className="text-gray-600">{t(facility.descriptionKey)}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl p-12 mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">{t('campusLifePage.studentClubsOrganizationsTitle')}</h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              {t('campusLifePage.studentClubsOrganizationsSubtitle')}
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {clubs.map((club, index) => (
                <div 
                  key={index}
                  className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all"
                >
                  <h3 className="font-bold text-gray-900 mb-1">{t(club.nameKey)}</h3>
                  <p className="text-sm text-teal-600 mb-2">{t(club.categoryKey)}</p>
                  <p className="text-sm text-gray-600">{t(club.membersKey)}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{t('campusLifePage.culturalEventsActivitiesTitle')}</h2>
              <p className="text-lg text-gray-600 mb-6">
                {t('campusLifePage.culturalEventsActivitiesSubtitle')}
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{t('campusLifePage.techFest.name')}</p>
                    <p className="text-gray-600">{t('campusLifePage.techFest.description')}</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{t('campusLifePage.culturalFest.name')}</p>
                    <p className="text-gray-600">{t('campusLifePage.culturalFest.description')}</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-coral-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{t('campusLifePage.sportsWeek.name')}</p>
                    <p className="text-gray-600">{t('campusLifePage.sportsWeek.description')}</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{t('campusLifePage.industryTalks.name')}</p>
                    <p className="text-gray-600">{t('campusLifePage.industryTalks.description')}</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80"
                alt="Campus Events"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gradient-to-br from-teal-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">{t('campusLifePage.bePartOfCommunityTitle')}</h2>
          <p className="text-xl mb-8 opacity-90">
            {t('campusLifePage.bePartOfCommunitySubtitle')}
          </p>
          <Link to="/contact" className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
            {t('admissionsPage.scheduleCampusVisit')}
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}