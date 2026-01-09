import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const auditFeatures = [
  {
    icon: '💸',
    title: 'Wasted spend',
    description: 'Identify campaigns and ads that are burning through budget without results.',
  },
  {
    icon: '🔧',
    title: 'Broken tracking',
    description: 'Detect conversion tracking issues that prevent accurate measurement.',
  },
  {
    icon: '👥',
    title: 'Audience saturation',
    description: 'Find audiences that have been over-targeted and are no longer converting.',
  },
  {
    icon: '📉',
    title: 'Creative fatigue',
    description: 'Spot ad creatives that have stopped performing but are still running.',
  },
];

const reportFeatures = [
  {
    icon: '📊',
    title: 'ROAS breakdowns',
    description: 'Detailed return on ad spend analysis across all campaigns and platforms.',
  },
  {
    icon: '🏥',
    title: 'Campaign health scores',
    description: 'Get instant visibility into which campaigns are performing and which need attention.',
  },
  {
    icon: '⚡',
    title: 'Scale / pause recommendations',
    description: 'AI-powered suggestions on what to scale and what to pause immediately.',
  },
];

export default function ResourcesPage() {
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
                Long-term SEO & Trust
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Free Resources to
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Master Paid Advertising
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Tools, guides, reports, and playbooks built from real account data — not theory.
              </p>
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Free Tools
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Powerful tools to analyze and optimize your ad performance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {[
                  {
                    icon: '🔍',
                    title: 'Ad Account Auditor',
                    description: 'Get instant AI-powered audit of your ad accounts',
                    link: '/free-audit',
                  },
                  {
                    icon: '📊',
                    title: 'ROAS Calculator',
                    description: 'Calculate and optimize your return on ad spend',
                    link: '#',
                  },
                  {
                    icon: '💰',
                    title: 'Budget Optimizer',
                    description: 'Find the optimal budget allocation across campaigns',
                    link: '#',
                  },
                  {
                    icon: '🎯',
                    title: 'CTR Analyzer',
                    description: 'Analyze click-through rates and identify improvements',
                    link: '#',
                  },
                  {
                    icon: '📈',
                    title: 'Performance Tracker',
                    description: 'Track and compare performance across time periods',
                    link: '#',
                  },
                  {
                    icon: '🤖',
                    title: 'AI Creative Scorer',
                    description: 'Score your ad creatives using AI performance prediction',
                    link: '#',
                  },
                ].map((tool, index) => (
                  <Link
                    key={index}
                    href={tool.link}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-100 hover:border-indigo-200 hover:shadow-lg transition-all group"
                  >
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{tool.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{tool.title}</h3>
                    <p className="text-sm text-gray-600">{tool.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Guides Section */}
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
                  Comprehensive Guides
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Step-by-step guides to master paid advertising across all platforms.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    icon: '📘',
                    title: 'Meta Ads Optimization Guide',
                    description: 'Complete guide to optimizing Facebook and Instagram ads for maximum ROI',
                    topics: ['Audience targeting', 'Creative best practices', 'Budget optimization', 'Conversion tracking'],
                  },
                  {
                    icon: '🔍',
                    title: 'Google Ads Mastery',
                    description: 'Everything you need to know about Google Search, Display, and Performance Max',
                    topics: ['Keyword strategy', 'Bid management', 'Quality score', 'Shopping ads'],
                  },
                  {
                    icon: '🎵',
                    title: 'TikTok Ads Playbook',
                    description: 'How to create viral-worthy TikTok ads that convert',
                    topics: ['Creative formats', 'Trending hooks', 'Audience building', 'Budget scaling'],
                  },
                  {
                    icon: '💼',
                    title: 'LinkedIn B2B Advertising',
                    description: 'Advanced strategies for B2B lead generation on LinkedIn',
                    topics: ['Account-based targeting', 'Lead gen forms', 'Message ads', 'Retargeting'],
                  },
                ].map((guide, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all"
                  >
                    <div className="text-5xl mb-6">{guide.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{guide.title}</h3>
                    <p className="text-gray-600 mb-6">{guide.description}</p>
                    <ul className="space-y-2">
                      {guide.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-center text-sm text-gray-700">
                          <svg className="w-4 h-4 text-indigo-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Reports Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Free Ad Account Audit
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Get an instant AI audit identifying critical issues in your ad accounts.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {auditFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-100 hover:border-indigo-200 hover:shadow-lg transition-all"
                  >
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 lg:p-12 text-white text-center shadow-2xl">
                <div className="max-w-2xl mx-auto">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4">No login required.</h3>
                  <p className="text-lg text-indigo-100 mb-8">
                    Get your free audit instantly — just provide your ad account details and we&apos;ll analyze it for you.
                  </p>
                  <Link
                    href="/free-audit"
                    className="inline-flex items-center px-8 py-4 bg-white text-indigo-600 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl"
                  >
                    Get Free Audit
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reports Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Performance Reports
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Download comprehensive reports and templates to track your ad performance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    icon: '📊',
                    title: 'Monthly Performance Report Template',
                    description: 'Professional template for monthly ad performance reporting',
                    download: true,
                  },
                  {
                    icon: '📈',
                    title: 'ROAS Analysis Report',
                    description: 'Deep dive into return on ad spend across all campaigns',
                    download: true,
                  },
                  {
                    icon: '🎯',
                    title: 'Campaign Health Dashboard',
                    description: 'Visual dashboard template for campaign health monitoring',
                    download: true,
                  },
                  {
                    icon: '💰',
                    title: 'Budget Allocation Report',
                    description: 'Analyze and optimize budget distribution across platforms',
                    download: true,
                  },
                  {
                    icon: '📉',
                    title: 'Waste Analysis Report',
                    description: 'Identify and quantify wasted ad spend',
                    download: true,
                  },
                  {
                    icon: '🚀',
                    title: 'Growth Opportunity Report',
                    description: 'Find scaling opportunities in your ad accounts',
                    download: true,
                  },
                ].map((report, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-100 hover:border-indigo-200 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-4xl">{report.icon}</div>
                      {report.download && (
                        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{report.title}</h3>
                    <p className="text-sm text-gray-600">{report.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Playbooks Section */}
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
                  Growth Playbooks
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Proven playbooks for scaling your advertising operations.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    icon: '🚀',
                    title: 'From $10K to $100K Monthly Spend',
                    description: 'Step-by-step playbook for scaling ad budgets 10x',
                    steps: ['Foundation setup', 'Budget scaling strategy', 'Creative scaling', 'Performance monitoring'],
                  },
                  {
                    icon: '📈',
                    title: 'ROAS Optimization Playbook',
                    description: 'Systematic approach to improving return on ad spend',
                    steps: ['Audit & analysis', 'Optimization tactics', 'Testing framework', 'Scaling winners'],
                  },
                  {
                    icon: '🎯',
                    title: 'Multi-Platform Expansion',
                    description: 'How to successfully expand from one platform to multiple',
                    steps: ['Platform selection', 'Budget allocation', 'Creative adaptation', 'Performance tracking'],
                  },
                  {
                    icon: '⚡',
                    title: 'Quick Win Optimization',
                    description: 'Fast fixes that deliver immediate results',
                    steps: ['Low-hanging fruit', 'Quick wins', 'Rapid testing', 'Immediate impact'],
                  },
                ].map((playbook, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all"
                  >
                    <div className="text-5xl mb-6">{playbook.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{playbook.title}</h3>
                    <p className="text-gray-600 mb-6">{playbook.description}</p>
                    <div className="space-y-3">
                      {playbook.steps.map((step, stepIndex) => (
                        <div key={stepIndex} className="flex items-center">
                          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-sm font-bold mr-3 flex-shrink-0">
                            {stepIndex + 1}
                          </div>
                          <span className="text-gray-700">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Free Ad Account Audit Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Instant Performance Reports
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Upload your ad data and receive comprehensive analysis in minutes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {reportFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all"
                  >
                    <div className="text-5xl mb-6">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-8 lg:p-12 border-2 border-indigo-200 shadow-xl">
                <div className="max-w-3xl mx-auto text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                    Upload Your Ad Data
                  </h3>
                  <p className="text-lg text-gray-600 mb-8">
                    Simply upload your campaign data from Meta, Google, or other platforms. Our AI will analyze it and provide actionable insights.
                  </p>
                  <Link
                    href="#upload"
                    className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    Upload Data
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </Link>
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
                Ready to Optimize Your Ads?
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                Start with a free audit and see exactly where you can improve your ad performance.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/free-audit"
                  className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
                >
                  👉 Get Free Audit
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-10 py-5 bg-transparent text-white rounded-lg font-bold text-lg border-3 border-white hover:bg-white/10 transition-all shadow-lg"
                >
                  Contact Us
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

