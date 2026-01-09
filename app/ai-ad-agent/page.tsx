import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const exampleQuestions = [
  {
    question: 'Why did ROAS drop yesterday?',
    answer: 'Ryze analyzes your campaign data and explains the specific factors that caused the drop, such as increased competition, audience fatigue, or creative performance decline.',
  },
  {
    question: 'Which creatives are wasting spend?',
    answer: 'Get a detailed breakdown of creatives that haven\'t converted in the last 30 days, with recommendations on what to pause or optimize.',
  },
  {
    question: 'What should I scale this week?',
    answer: 'Ryze identifies your top-performing campaigns and provides specific scaling recommendations with expected ROI impact.',
  },
  {
    question: 'How can I improve my CTR?',
    answer: 'Receive actionable insights on creative elements, targeting adjustments, and bidding strategies that can increase your click-through rate.',
  },
  {
    question: 'Where is my budget leaking?',
    answer: 'Get a comprehensive audit showing exactly where your ad spend is going to waste, with specific campaigns and audiences to address.',
  },
];

const decisionIntelligence = [
  {
    title: 'Dashboards',
    description: 'Show you data',
    icon: '📊',
    color: 'from-gray-400 to-gray-500',
  },
  {
    title: 'Ryze AI',
    description: 'Tells you what to do',
    icon: '🤖',
    color: 'from-indigo-600 to-purple-600',
  },
];

export default function AIAdAgentPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold mb-8">
                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2 animate-pulse"></span>
                AI-Powered Ad Intelligence
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                &quot;ChatGPT for Paid Ads&quot;
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  — But Connected to Your Accounts
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Ask Ryze questions in plain English and get instant, actionable answers about your ad performance.
              </p>
            </div>
          </div>
        </section>

        {/* Natural Language Queries Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Natural Language Queries
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Ask questions the way you think, not the way dashboards force you to navigate.
                </p>
              </div>

              <div className="space-y-6">
                {exampleQuestions.map((item, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-3 italic">
                          &quot;{item.question}&quot;
                        </h3>
                        <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Decision Intelligence vs Dashboards */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Decision Intelligence vs Dashboards
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Ryze doesn&apos;t just show you data — it tells you what to do with it.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {decisionIntelligence.map((item, index) => (
                  <div
                    key={index}
                    className={`bg-white rounded-2xl p-10 border-2 ${
                      index === 1 ? 'border-indigo-200 shadow-xl' : 'border-gray-200'
                    }`}
                  >
                    <div className={`w-20 h-20 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                      <span className="text-4xl">{item.icon}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-lg text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-10 text-white text-center shadow-2xl">
                <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                  Stop Staring at Charts. Start Taking Action.
                </h3>
                <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
                  Ryze analyzes your data, identifies opportunities, and gives you clear recommendations — not just more numbers to interpret.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 bg-white text-indigo-600 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl"
                >
                  Try Ryze Free
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Ask Ryze Your Questions?
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                Book a demo and see how Ryze answers your questions about ad performance in real-time.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
                >
                  👉 Book a Demo
                </Link>
                <Link
                  href="/how-it-works"
                  className="w-full sm:w-auto px-10 py-5 bg-transparent text-white rounded-lg font-bold text-lg border-3 border-white hover:bg-white/10 transition-all shadow-lg"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

