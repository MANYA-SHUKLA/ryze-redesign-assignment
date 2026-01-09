import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const integrations = [
  {
    category: 'Advertising Platforms',
    platforms: [
      {
        name: 'Meta Ads',
        description: 'Facebook & Instagram advertising',
        icon: '📘',
        color: 'from-blue-600 to-blue-700',
        features: ['Campaign optimization', 'Creative testing', 'Audience management', 'Budget rebalancing'],
      },
      {
        name: 'Google Ads',
        description: 'Search, Display, Shopping, YouTube',
        icon: '🔍',
        color: 'from-blue-400 to-blue-500',
        features: ['Keyword optimization', 'Bid management', 'Performance Max', 'Shopping campaigns'],
      },
      {
        name: 'TikTok Ads',
        description: 'Video advertising platform',
        icon: '🎵',
        color: 'from-black to-gray-800',
        features: ['Video creative optimization', 'Audience targeting', 'Budget scaling', 'Performance tracking'],
      },
      {
        name: 'LinkedIn Ads',
        description: 'B2B professional advertising',
        icon: '💼',
        color: 'from-blue-600 to-blue-700',
        features: ['Account-based targeting', 'Lead gen optimization', 'Message ads', 'Retargeting'],
      },
      {
        name: 'Snapchat Ads',
        description: 'Stories and AR advertising',
        icon: '👻',
        color: 'from-yellow-400 to-yellow-500',
        features: ['Story ads', 'AR lens campaigns', 'Audience building', 'Performance optimization'],
      },
      {
        name: 'Pinterest Ads',
        description: 'Visual discovery advertising',
        icon: '📌',
        color: 'from-red-500 to-red-600',
        features: ['Pin optimization', 'Shopping ads', 'Audience targeting', 'Budget management'],
      },
    ],
  },
  {
    category: 'Analytics & Data Tools',
    platforms: [
      {
        name: 'Google Analytics',
        description: 'Website and conversion tracking',
        icon: '📊',
        color: 'from-orange-400 to-orange-500',
        features: ['Conversion tracking', 'Attribution analysis', 'Customer journey', 'ROAS calculation'],
      },
      {
        name: 'Facebook Pixel',
        description: 'Meta conversion tracking',
        icon: '📘',
        color: 'from-blue-600 to-blue-700',
        features: ['Event tracking', 'Custom conversions', 'Audience building', 'Attribution'],
      },
      {
        name: 'Google Tag Manager',
        description: 'Tag management system',
        icon: '🏷️',
        color: 'from-orange-500 to-orange-600',
        features: ['Tag deployment', 'Event tracking', 'Conversion setup', 'Data layer'],
      },
      {
        name: 'Shopify',
        description: 'E-commerce platform',
        icon: '🛍️',
        color: 'from-green-500 to-green-600',
        features: ['Product feed', 'Conversion tracking', 'Revenue attribution', 'Customer data'],
      },
    ],
  },
];

export default function IntegrationsPage() {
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
                Show Ecosystem
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Integrations &
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Platform Support
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Connect all your advertising platforms and analytics tools in one place.
              </p>
            </div>
          </div>
        </section>

        {/* Integrations Grid */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto space-y-16">
              {integrations.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{category.category}</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {category.platforms.map((platform, platformIndex) => (
                      <div
                        key={platformIndex}
                        className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all group"
                      >
                        <div className={`w-16 h-16 bg-gradient-to-br ${platform.color} rounded-xl flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                          {platform.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{platform.name}</h3>
                        <p className="text-gray-600 text-sm mb-4">{platform.description}</p>
                        <ul className="space-y-2">
                          {platform.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                              <svg
                                className="w-4 h-4 text-indigo-600 mr-2 flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coming Soon */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl p-10 border-2 border-indigo-200 shadow-xl">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">More Integrations Coming</h2>
                  <p className="text-lg text-gray-700 mb-6">
                    We&apos;re constantly adding support for new platforms and tools. Have a platform in mind?
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    Request an Integration
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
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
                Ready to Connect Your Platforms?
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                See how Ryze can unify all your advertising platforms and analytics tools.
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

