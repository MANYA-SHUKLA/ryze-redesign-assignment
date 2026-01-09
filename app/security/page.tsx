import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const securityFeatures = [
  {
    icon: '🔒',
    title: 'Read-Only Access',
    description: 'Ryze connects to your ad accounts with read-only permissions. We can analyze and recommend, but we never make changes without your explicit approval.',
    details: [
      'View-only access to campaign data',
      'No ability to modify settings or budgets',
      'All actions require your approval',
      'Full audit trail of all recommendations',
    ],
  },
  {
    icon: '🛡️',
    title: 'Enterprise-Grade Security',
    description: 'Your data is protected with bank-level encryption and security protocols.',
    details: [
      '256-bit SSL encryption',
      'SOC 2 Type II compliant',
      'Regular security audits',
      'ISO 27001 certified infrastructure',
    ],
  },
  {
    icon: '🔐',
    title: 'Data Privacy',
    description: 'We never sell your data. Your ad performance data is used solely to optimize your campaigns.',
    details: [
      'Data never shared with third parties',
      'No data used for training other models',
      'You own your data completely',
      'GDPR and CCPA compliant',
    ],
  },
  {
    icon: '✅',
    title: 'Compliance & Certifications',
    description: 'We meet the highest standards for data security and privacy compliance.',
    details: [
      'GDPR compliant',
      'CCPA compliant',
      'SOC 2 Type II',
      'Regular compliance audits',
    ],
  },
];

export default function SecurityPage() {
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
                Enterprise Security
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Security & Privacy
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  You Can Trust
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Enterprise-grade security and privacy assurance. Your data is protected with the highest standards.
              </p>
            </div>
          </div>
        </section>

        {/* Security Features */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {securityFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all"
                  >
                    <div className="text-5xl mb-6">{feature.icon}</div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h2>
                    <p className="text-gray-700 mb-6 leading-relaxed">{feature.description}</p>
                    <ul className="space-y-3">
                      {feature.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-indigo-600 mr-3 mt-0.5 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Data Handling Section */}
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
                  Data Handling
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  How we handle your data with the utmost care and security.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: 'What We Access',
                    content: 'Ryze only accesses campaign performance data, ad creatives, and account settings. We never access personal information, payment details, or any data outside of your ad accounts.',
                  },
                  {
                    title: 'How We Use Your Data',
                    content: 'Your data is used exclusively to optimize your ad campaigns. We analyze performance patterns, identify optimization opportunities, and provide recommendations. Your data is never used to train models for other customers or shared with third parties.',
                  },
                  {
                    title: 'Data Storage',
                    content: 'All data is encrypted at rest and in transit. We use industry-leading cloud infrastructure with redundant backups and disaster recovery protocols.',
                  },
                  {
                    title: 'Data Retention',
                    content: 'We retain your data only as long as necessary to provide our services. You can request data deletion at any time, and we will comply within 30 days.',
                  },
                ].map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-8 border border-gray-100 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{item.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Privacy Assurance Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-10 lg:p-12 text-white shadow-2xl">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold mb-4">Privacy Assurance</h2>
                </div>
                <div className="space-y-6 text-lg text-indigo-100">
                  <p>
                    <strong className="text-white">Your privacy is our priority.</strong> We are committed to protecting your data and being transparent about how we use it.
                  </p>
                  <p>
                    We never sell your data. We never use your data to train models for other customers. We never share your data with third parties without your explicit consent.
                  </p>
                  <p>
                    You have full control over your data. You can disconnect your accounts at any time, request data deletion, or export your data whenever you need it.
                  </p>
                </div>
                <div className="mt-8 pt-8 border-t border-white/20">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                      href="/privacy-policy"
                      className="px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-all"
                    >
                      Read Privacy Policy
                    </Link>
                    <Link
                      href="/contact"
                      className="px-6 py-3 bg-transparent text-white rounded-lg font-semibold border-2 border-white hover:bg-white/10 transition-all"
                    >
                      Contact Security Team
                    </Link>
                  </div>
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

