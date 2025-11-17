import { Brain, Sparkles, Rocket, TrendingUp } from 'lucide-react';

export default function AIEducation() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-teal-900 to-purple-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzAgMS4xLS45IDItMiAycy0yLS45LTItMiAuOS0yIDItMiAyIC45IDIgMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-teal-300" />
            <span className="font-semibold">AI-Powered Education</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Leading Egypt in AI-Driven Learning
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            SUT is at the forefront of AI integration in education, ensuring every graduate 
            is proficient in using artificial intelligence to enhance their work and drive innovation
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-500 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">AI Across All Programs</h3>
            <p className="text-white/80">
              Every student learns to leverage ChatGPT, Copilot, and other AI tools regardless 
              of their specialization, making them more productive and innovative
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Dedicated AI Labs</h3>
            <p className="text-white/80">
              State-of-the-art AI research facilities equipped with latest hardware and software 
              for machine learning, computer vision, and natural language processing
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-400 to-coral-500 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Industry AI Projects</h3>
            <p className="text-white/80">
              Students work on real AI implementation projects with partner companies, 
              gaining practical experience in applying AI to solve business challenges
            </p>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-12 border border-white/10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Why AI Matters at SUT</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-teal-500/20 rounded-full p-2 flex-shrink-0">
                    <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Future-Proof Skills</h4>
                    <p className="text-white/80">
                      AI is transforming every industry. Our graduates enter the workforce already 
                      proficient in tools that will define the next decade of technology
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-500/20 rounded-full p-2 flex-shrink-0">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Enhanced Productivity</h4>
                    <p className="text-white/80">
                      Students learn to work smarter, using AI assistants for coding, design, 
                      research, and problem-solving—skills that multiply their output
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-coral-500/20 rounded-full p-2 flex-shrink-0">
                    <div className="w-2 h-2 bg-coral-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Competitive Advantage</h4>
                    <p className="text-white/80">
                      SUT graduates stand out in the job market with demonstrated AI expertise, 
                      making them highly sought after by leading employers
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-2xl p-8 border border-white/20">
              <h4 className="text-2xl font-bold mb-8 text-center">AI Tools Students Master</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">🤖</div>
                  <div className="font-semibold">ChatGPT</div>
                  <div className="text-sm text-white/70">AI Assistant</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">💻</div>
                  <div className="font-semibold">GitHub Copilot</div>
                  <div className="text-sm text-white/70">Code Generation</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">🎨</div>
                  <div className="font-semibold">Midjourney</div>
                  <div className="text-sm text-white/70">Design Tools</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">📊</div>
                  <div className="font-semibold">TensorFlow</div>
                  <div className="text-sm text-white/70">ML Framework</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">🧠</div>
                  <div className="font-semibold">PyTorch</div>
                  <div className="text-sm text-white/70">Deep Learning</div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-3xl mb-2">📈</div>
                  <div className="font-semibold">Analytics AI</div>
                  <div className="text-sm text-white/70">Data Science</div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <a href="/programs" className="inline-block bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
                  Explore AI Programs
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
