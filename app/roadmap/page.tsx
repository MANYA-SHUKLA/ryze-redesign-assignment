import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const roadmapItems = [
  {
    quarter: 'Q1 2024',
    status: 'completed',
    items: [
      'Multi-platform support (Meta, Google)',
      'AI creative generation',
      'Automated budget rebalancing',
      'Real-time performance monitoring',
    ],
  },
  {
    quarter: 'Q2 2024',
    status: 'completed',
    items: [
      'TikTok Ads integration',
      'LinkedIn Ads support',
      'ChatGPT-style natural language queries',
      'Advanced reporting dashboard',
    ],
  },
  {
    quarter: 'Q3 2024',
    status: 'in-progress',
    items: [
      'Snapchat Ads integration',
      'Pinterest Ads support',
      'Custom AI agent training',
      'API access for enterprise',
    ],
  },
  {
    quarter: 'Q4 2024',
    status: 'planned',
    items: [
      'Amazon Ads integration',
      'Twitter/X Ads support',
      'Advanced predictive analytics',
      'White-label options for agencies',
    ],
  },
  {
    quarter: '2025',
    status: 'planned',
    items: [
      'Emerging platform support',
      'Advanced AI models',
      'Custom workflow automation',
      'Enterprise SSO and security',
    ],
  },
];

export default function RoadmapPage() {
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
                Transparency & Trust
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Product Roadmap
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                See what we&apos;re building and what&apos;s coming next. We believe in transparency.
              </p>
            </div>
          </div>
        </section>

        {/* Roadmap Timeline */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-5xl mx-auto">
              <div className="space-y-12">
                {roadmapItems.map((item, index) => (
                  <div key={index} className="relative">
                    {/* Timeline line */}
                    {index < roadmapItems.length - 1 && (
                      <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-gradient-to-b from-indigo-200 to-purple-200"></div>
                    )}

                    <div className="flex gap-6">
                      {/* Status indicator */}
                      <div className="flex-shrink-0">
                        <div
                          className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-white shadow-lg ${
                            item.status === 'completed'
                              ? 'bg-gradient-to-br from-green-500 to-green-600'
                              : item.status === 'in-progress'
                              ? 'bg-gradient-to-br from-indigo-600 to-purple-600'
                              : 'bg-gradient-to-br from-gray-400 to-gray-500'
                          }`}
                        >
                          {item.status === 'completed' ? (
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : item.status === 'in-progress' ? (
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          ) : (
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 shadow-lg">
                        <div className="flex items-center justify-between mb-6">
                          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{item.quarter}</h2>
                          <span
                            className={`px-4 py-1 rounded-full text-sm font-semibold ${
                              item.status === 'completed'
                                ? 'bg-green-100 text-green-700'
                                : item.status === 'in-progress'
                                ? 'bg-indigo-100 text-indigo-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {item.status === 'completed'
                              ? 'Completed'
                              : item.status === 'in-progress'
                              ? 'In Progress'
                              : 'Planned'}
                          </span>
                        </div>
                        <ul className="space-y-3">
                          {item.items.map((roadmapItem, itemIndex) => (
                            <li key={itemIndex} className="flex items-start">
                              <svg
                                className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                                  item.status === 'completed'
                                    ? 'text-green-600'
                                    : item.status === 'in-progress'
                                    ? 'text-indigo-600'
                                    : 'text-gray-400'
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                {item.status === 'completed' ? (
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                ) : (
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                )}
                              </svg>
                              <span
                                className={
                                  item.status === 'completed'
                                    ? 'text-gray-700'
                                    : item.status === 'in-progress'
                                    ? 'text-gray-900 font-medium'
                                    : 'text-gray-500'
                                }
                              >
                                {roadmapItem}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Request Features Section */}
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
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h10m-7 4h7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Have a Feature Request?</h2>
                  <p className="text-lg text-gray-700 mb-8">
                    We&apos;re always listening to our customers. Share your ideas and help shape the future of Ryze.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    Submit Feature Request
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

