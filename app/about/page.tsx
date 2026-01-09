import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const values = [
  {
    icon: '🎯',
    title: 'Transparency',
    description: 'We believe in complete transparency. Every action Ryze takes is logged, explained, and reversible.',
  },
  {
    icon: '🚀',
    title: 'Results-Driven',
    description: 'We measure success by your success. Our only goal is improving your ad performance.',
  },
  {
    icon: '🤝',
    title: 'Partnership',
    description: 'We\'re not just a tool—we\'re your AI growth partner, working alongside you to scale.',
  },
  {
    icon: '🔬',
    title: 'Innovation',
    description: 'We continuously push the boundaries of what AI can do for paid advertising.',
  },
  {
    icon: '🛡️',
    title: 'Security First',
    description: 'Your data security and privacy are non-negotiable. We treat your accounts like our own.',
  },
  {
    icon: '📊',
    title: 'Data-Driven',
    description: 'Every decision we make is backed by real performance data, not assumptions.',
  },
];

export default function AboutPage() {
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
                Brand Credibility
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Building the Future of
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  AI-Powered Advertising
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                We&apos;re on a mission to make paid advertising accessible, automated, and profitable for everyone.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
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
                  Our Mission
                </h2>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-10 lg:p-12 border border-indigo-100">
                <p className="text-2xl sm:text-3xl text-gray-900 font-semibold mb-6 text-center leading-relaxed">
                  To democratize paid advertising by making AI-powered optimization accessible to businesses of all sizes.
                </p>
                <p className="text-lg text-gray-700 text-center leading-relaxed">
                  We believe that every business, regardless of budget or team size, should have access to the same level of ad optimization that only large enterprises could afford before.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Ryze Was Built */}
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
                  Why Ryze Was Built
                </h2>
              </div>

              <div className="space-y-8">
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-3xl">💸</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">The Problem We Saw</h3>
                      <p className="text-gray-700 leading-relaxed mb-4">
                        80% of paid ads lose money. Not because the products are bad, but because managing paid ads at scale is impossible for humans. There are too many settings, too many platforms, and too many variables changing in real-time.
                      </p>
                      <p className="text-gray-700 leading-relaxed">
                        Teams were treating paid ads like &quot;set and forget&quot; campaigns, but the reality is they need constant attention—attention that humans can&apos;t provide 24/7.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-3xl">🤖</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">The Solution We Built</h3>
                      <p className="text-gray-700 leading-relaxed mb-4">
                        Ryze is an AI-powered ad agent that never sleeps. It continuously monitors, optimizes, and scales your campaigns across all platforms—making micro-adjustments every hour that humans would take days or weeks to identify.
                      </p>
                      <p className="text-gray-700 leading-relaxed">
                        Think of it as ChatGPT for paid ads, but connected directly to your ad accounts. You ask questions, get answers, and Ryze takes action.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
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
                  Vision of AI-Driven Marketing
                </h2>
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-10 lg:p-12 text-white shadow-2xl">
                <p className="text-xl sm:text-2xl leading-relaxed mb-6">
                  We envision a future where AI handles the complexity of paid advertising, freeing marketers to focus on strategy, creativity, and growth.
                </p>
                <p className="text-lg text-indigo-100 leading-relaxed mb-6">
                  In this future, every business—from startups to enterprises—has access to world-class ad optimization. Budgets are allocated perfectly. Creatives are tested continuously. Performance is optimized in real-time.
                </p>
                <p className="text-lg text-indigo-100 leading-relaxed">
                  And marketers? They spend their time on what matters: understanding customers, building brands, and driving growth—not babysitting dashboards.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Company Values */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Company Values
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  The principles that guide everything we do.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {values.map((value, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all"
                  >
                    <div className="text-5xl mb-6">{value.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                ))}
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
                Join Us in Building the Future
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                Ready to see how AI can transform your paid advertising?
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

