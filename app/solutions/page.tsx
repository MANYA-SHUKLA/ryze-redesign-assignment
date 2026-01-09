import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const useCases = [
  {
    category: 'DTC & E-commerce Brands',
    icon: '🛍️',
    title: 'For DTC & E-commerce Brands',
    benefits: [
      'Scale winning products faster',
      'Kill unprofitable campaigns early',
      'Reduce dependency on expensive agencies',
    ],
    description: 'Ryze continuously tests creatives and reallocates budgets based on real conversion data.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    category: 'SaaS Companies',
    icon: '💻',
    title: 'For SaaS Companies',
    benefits: [
      'Optimize CAC across channels',
      'Align ads with lifecycle stages',
      'Improve trial-to-paid efficiency',
    ],
    description: 'Ryze identifies which audiences convert — not just click.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    category: 'Agencies',
    icon: '🏢',
    title: 'For Agencies',
    benefits: [
      'Manage more clients without hiring',
      'Deliver measurable performance improvements',
      'White-label AI optimization',
    ],
    description: 'Ryze works silently in the background while you stay client-facing.',
    color: 'from-indigo-500 to-purple-500',
  },
];

const platforms = [
  {
    name: 'Meta Ads',
    description: 'Facebook & Instagram advertising',
    icon: '📘',
    color: 'from-blue-600 to-blue-700',
  },
  {
    name: 'Google Ads',
    description: 'Search, Display & Shopping',
    icon: '🔍',
    color: 'from-blue-400 to-blue-500',
  },
  {
    name: 'Performance Max',
    description: 'AI-powered Google campaigns',
    icon: '⚡',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    name: 'YouTube Ads',
    description: 'Video advertising at scale',
    icon: '📺',
    color: 'from-red-500 to-red-600',
  },
];

export default function SolutionsPage() {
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
                Use Cases & Platforms
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Who Ryze Is
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Built For
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Ryze adapts to different growth stages and industries.
              </p>
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {useCases.map((useCase, index) => (
                  <div
                    key={index}
                    className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                  >
                    {/* Icon */}
                    <div className={`w-16 h-16 bg-gradient-to-br ${useCase.color} rounded-xl flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                      {useCase.icon}
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{useCase.title}</h2>

                    {/* Benefits */}
                    <ul className="space-y-3 mb-6">
                      {useCase.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start">
                          <svg
                            className="w-6 h-6 text-indigo-600 mr-3 mt-0.5 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Description */}
                    <p className="text-gray-600 italic border-t border-gray-100 pt-6">
                      {useCase.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Supported Platforms Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Supported
                  <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Platforms
                  </span>
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  One AI brain. Multiple platforms.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {platforms.map((platform, index) => (
                  <div
                    key={index}
                    className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-start gap-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${platform.color} rounded-xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform flex-shrink-0`}>
                        {platform.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{platform.name}</h3>
                        <p className="text-gray-600">{platform.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coming Soon */}
              <div className="text-center bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">More integrations coming</h3>
                </div>
                <p className="text-gray-600">
                  We&apos;re constantly adding support for new advertising platforms. Have a platform in mind?{' '}
                  <Link href="/contact" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                    Let us know
                  </Link>
                  .
                </p>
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
                Ready to See How Ryze Works for You?
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                Get a free ad account audit and discover how Ryze can optimize your campaigns.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="#audit"
                  className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
                >
                  👉 Get My Free Audit
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-10 py-5 bg-transparent text-white rounded-lg font-bold text-lg border-3 border-white hover:bg-white/10 transition-all shadow-lg"
                >
                  Contact Sales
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

