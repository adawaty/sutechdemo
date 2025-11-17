import { Brain, Sparkles, Rocket, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next'; // Import useTranslation
import { Link } from 'react-router'; // Import Link

export default function AIEducation() {
  const { t } = useTranslation(); // Initialize useTranslation

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-teal-900 to-purple-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGwsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiPjxwYXRoIGQ9Ik0zNiAxNGMwIDEuMS0uOSAyLTItMnMtMi0uOS0yLTkgLjktMiAyLTJzMiAuOSAyIDJ6Ii8+PC9nPg==')] opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-teal-300" />
            <span className="font-semibold">{t('ai_education.highlight')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('ai_education.title')}
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            {t('ai_education.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-500 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">{t('ai_education.card1_title')}</h3>
            <p className="text-white/80">
              {t('ai_education.card1_description')}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">{t('ai_education.card2_title')}</h3>
            <p className="text-white/80">
              {t('ai_education.card2_description')}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-400 to-coral-500 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">{t('ai_education.card3_title')}</h3>
            <p className="text-white/80">
              {t('ai_education.card3_description')}
            </p>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-12 border border-white/10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">{t('ai_education.why_ai_title')}</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-teal-500/20 rounded-full p-2 flex-shrink-0">
                    <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{t('ai_education.reason1_title')}</h4>
                    <p className="text-white/80">
                      {t('ai_education.reason1_description')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-500/20 rounded-full p-2 flex-shrink-0">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{t('ai_education.reason2_title')}</h4>
                    <p className="text-white/80">
                      {t('ai_education.reason2_description')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-coral-500/20 rounded-full p-2 flex-shrink-0">
                    <div className="w-2 h-2 bg-coral-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{t('ai_education.reason3_title')}</h4>
                    <p className="text-white/80">
                      {t('ai_education.reason3_description')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-2xl p-8 border border-white/20">
              <h4 className="text-2xl font-bold mb-8 text-center">{t('ai_education.tools_title')}</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">🤖</div>
                  <div className="font-semibold">{t('ai_education.tool1_name')}</div>
                  <div className="text-sm text-white/70">{t('ai_education.tool1_description')}</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">💻</div>
                  <div className="font-semibold">{t('ai_education.tool2_name')}</div>
                  <div className="text-sm text-white/70">{t('ai_education.tool2_description')}</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">🎨</div>
                  <div className="font-semibold">{t('ai_education.tool3_name')}</div>
                  <div className="text-sm text-white/70">{t('ai_education.tool3_description')}</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">📊</div>
                  <div className="font-semibold">{t('ai_education.tool4_name')}</div>
                  <div className="text-sm text-white/70">{t('ai_education.tool4_description')}</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">🧠</div>
                  <div className="font-semibold">{t('ai_education.tool5_name')}</div>
                  <div className="text-sm text-white/70">{t('ai_education.tool5_description')}</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">📈</div>
                  <div className="font-semibold">{t('ai_education.tool6_name')}</div>
                  <div className="text-sm text-white/70">{t('ai_education.tool6_description')}</div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Link to="/programs" className="inline-block bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
                  {t('ai_education.explore_programs_button')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}