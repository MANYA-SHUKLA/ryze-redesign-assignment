import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const painPoints = [
  {
    problem: 'Manual Optimization is Too Slow',
    description: 'By the time you notice a campaign is failing, you\'ve already wasted budget.',
    ryzeSolution: 'Ryze detects issues in real-time and makes adjustments every hour.',
    icon: '⏱️',
  },
  {
    problem: 'Too Many Settings to Monitor',
    description: 'Hundreds of settings across multiple platforms that require constant attention.',
    ryzeSolution: 'Ryze monitors everything 24/7 and optimizes automatically.',
    icon: '⚙️',
  },
  {
    problem: 'Human Error Costs Money',
    description: 'One wrong bid adjustment or missed opportunity can waste thousands.',
    ryzeSolution: 'AI makes data-driven decisions, eliminating human error.',
    icon: '❌',
  },
  {
    problem: 'Can\'t Scale Fast Enough',
    description: 'Manual optimization doesn\'t scale. More campaigns = more time needed.',
    ryzeSolution: 'Ryze handles unlimited campaigns with the same quality.',
    icon: '📈',
  },
  {
    problem: 'Reactive, Not Proactive',
    description: 'You\'re always fixing problems after they happen, not preventing them.',
    ryzeSolution: 'Ryze predicts issues and prevents them before they impact performance.',
    icon: '🔮',
  },
  {
    problem: 'No Time for Strategy',
    description: 'You spend all your time on tactical optimization, not strategic growth.',
    ryzeSolution: 'Ryze handles tactics, freeing you to focus on strategy and growth.',
    icon: '🎯',
  },
];

const myths = [
  {
    myth: 'I can optimize my ads better than AI',
    reality: 'AI analyzes millions of data points simultaneously. Humans can\'t process that much information or react fast enough.',
  },
  {
    myth: 'AI will make mistakes',
    reality: 'AI makes fewer mistakes than humans. Every action is logged, explained, and reversible. You stay in control.',
  },
  {
    myth: 'I need to understand every change',
    reality: 'You can ask Ryze questions in plain English. It explains every recommendation clearly.',
  },
  {
    myth: 'Manual optimization gives me more control',
    reality: 'Ryze gives you MORE control. You see everything, approve changes, and can override any decision.',
  },
];

export default function RyzeVsManualAdsPage() {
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
                Educate + Convert Skeptics
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Ryze vs.
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Manual Ad Management
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Why trying to manage paid ads manually is costing you money and time.
              </p>
            </div>
          </div>
        </section>

        {/* Pain Points Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  The Problem with Manual Management
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  These are the real costs of trying to manage paid ads yourself.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {painPoints.map((point, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white to-red-50 rounded-2xl p-8 border-2 border-red-100"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="text-4xl">{point.icon}</div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{point.problem}</h3>
                        <p className="text-gray-700 mb-4">{point.description}</p>
                      </div>
                    </div>
                    <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-100">
                      <p className="text-sm font-semibold text-indigo-900 mb-1">Ryze Solution:</p>
                      <p className="text-indigo-700">{point.ryzeSolution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Myths vs Reality */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Myths vs. Reality
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Common misconceptions about AI-powered ad management.
                </p>
              </div>

              <div className="space-y-6">
                {myths.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="border-r border-gray-200 pr-6">
                        <div className="flex items-center mb-3">
                          <svg className="w-6 h-6 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                          <h3 className="text-lg font-bold text-gray-900">Myth</h3>
                        </div>
                        <p className="text-gray-700 italic">&quot;{item.myth}&quot;</p>
                      </div>
                      <div>
                        <div className="flex items-center mb-3">
                          <svg className="w-6 h-6 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <h3 className="text-lg font-bold text-gray-900">Reality</h3>
                        </div>
                        <p className="text-gray-700">{item.reality}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* The Cost of Manual Management */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-10 lg:p-12 text-white shadow-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-3xl sm:text-4xl font-bold mb-4">The Real Cost of Manual Management</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {[
                    { label: 'Time Spent', value: '20+ hrs/week', cost: '$2,000+/month' },
                    { label: 'Missed Opportunities', value: 'Slow reactions', cost: '10-30% ROI loss' },
                    { label: 'Human Error', value: 'Mistakes happen', cost: 'Wasted budget' },
                  ].map((item, index) => (
                    <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
                      <div className="text-2xl font-bold mb-2">{item.value}</div>
                      <div className="text-sm text-gray-300 mb-1">{item.label}</div>
                      <div className="text-lg font-semibold text-red-300">{item.cost}</div>
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <p className="text-xl text-gray-300 mb-4">
                    With Ryze, you get better results in 2 hours/week instead of 20+ hours.
                  </p>
                  <p className="text-2xl font-bold">
                    That&apos;s 90% of your time back.
                  </p>
                </div>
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
                Stop Wasting Time on Manual Optimization
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                See how Ryze can automate your ad management and give you 90% of your time back.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
                >
                  Book a Demo
                </Link>
                <Link
                  href="/free-audit"
                  className="w-full sm:w-auto px-10 py-5 bg-transparent text-white rounded-lg font-bold text-lg border-3 border-white hover:bg-white/10 transition-all shadow-lg"
                >
                  Get Free Audit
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

