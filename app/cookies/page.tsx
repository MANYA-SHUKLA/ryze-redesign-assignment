import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const cookieTypes = [
  {
    category: 'Essential Cookies',
    description: 'These cookies are necessary for the website to function and cannot be switched off.',
    purpose: 'Required for basic site functionality, security, and user authentication.',
    examples: [
      'Session management',
      'Security authentication',
      'Load balancing',
      'Cookie consent preferences',
    ],
    canDisable: false,
  },
  {
    category: 'Analytics Cookies',
    description: 'These cookies help us understand how visitors interact with our website.',
    purpose: 'We use these to analyze site usage and improve user experience.',
    examples: [
      'Page views and navigation',
      'Time spent on pages',
      'Traffic sources',
      'User behavior patterns',
    ],
    canDisable: true,
  },
  {
    category: 'Functional Cookies',
    description: 'These cookies enable enhanced functionality and personalization.',
    purpose: 'Remember your preferences and provide personalized features.',
    examples: [
      'Language preferences',
      'Region settings',
      'Display preferences',
      'Form data retention',
    ],
    canDisable: true,
  },
  {
    category: 'Marketing Cookies',
    description: 'These cookies are used to deliver relevant advertisements and track campaign performance.',
    purpose: 'Help us measure the effectiveness of our marketing campaigns.',
    examples: [
      'Ad campaign tracking',
      'Conversion tracking',
      'Retargeting',
      'Social media integration',
    ],
    canDisable: true,
  },
];

export default function CookiesPage() {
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
                GDPR / Compliance
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Cookie Policy
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                This Cookie Policy explains how Ryze.ai uses cookies and similar technologies to recognize you when you visit our website.
              </p>
            </div>
          </div>
        </section>

        {/* What Are Cookies Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What Are Cookies?</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We use cookies to enhance your experience, analyze site usage, and assist in our marketing efforts. By continuing to use our website, you consent to our use of cookies as described in this policy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Types of Cookies */}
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
                  Types of Cookies We Use
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  We use different types of cookies for various purposes.
                </p>
              </div>

              <div className="space-y-8">
                {cookieTypes.map((type, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{type.category}</h3>
                        <p className="text-gray-700 mb-3">{type.description}</p>
                        <p className="text-gray-600 text-sm italic">{type.purpose}</p>
                      </div>
                      {type.canDisable && (
                        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold">
                          Can Disable
                        </span>
                      )}
                      {!type.canDisable && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                          Required
                        </span>
                      )}
                    </div>
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-gray-900 mb-2">Examples:</p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {type.examples.map((example, exampleIndex) => (
                          <li key={exampleIndex} className="flex items-center text-sm text-gray-700">
                            <svg
                              className="w-4 h-4 text-indigo-600 mr-2 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Cookie Management Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Managing Your Cookie Preferences
                </h2>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 lg:p-10 border border-indigo-100">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Browser Settings</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Most web browsers allow you to control cookies through their settings. You can set your browser to refuse cookies or alert you when cookies are being sent. However, disabling certain cookies may limit your ability to use some features of our website.
                    </p>
                    <p className="text-sm text-gray-600">
                      Instructions for managing cookies in popular browsers:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4 mt-2 text-sm">
                      <li>Chrome: Settings → Privacy and Security → Cookies</li>
                      <li>Firefox: Options → Privacy & Security → Cookies</li>
                      <li>Safari: Preferences → Privacy → Cookies</li>
                      <li>Edge: Settings → Privacy → Cookies</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Cookie Consent</h3>
                    <p className="text-gray-700 leading-relaxed">
                      When you first visit our website, you will see a cookie consent banner. You can accept all cookies, reject non-essential cookies, or customize your preferences. You can change your preferences at any time by clicking the cookie settings link in the footer.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Third-Party Cookies</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Some cookies are placed by third-party services that appear on our pages. We do not control these cookies, so please check the third-party websites for more information about their cookies and how to manage them.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Information */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookie Duration</h2>
                  <p className="text-gray-700 leading-relaxed">
                    Cookies may be either &quot;persistent&quot; or &quot;session&quot; cookies. Persistent cookies remain on your device for a set period or until you delete them, while session cookies are deleted when you close your browser.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Updates to This Policy</h2>
                  <p className="text-gray-700 leading-relaxed">
                    We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated policy on this page.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Under GDPR and other privacy laws, you have the right to:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                    <li>Be informed about cookie usage</li>
                    <li>Give or withdraw consent for non-essential cookies</li>
                    <li>Access information about cookies used</li>
                    <li>Request deletion of cookie data</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                  <p className="text-gray-700 leading-relaxed">
                    If you have questions about our use of cookies, please contact us at:
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-2">
                    Email: privacy@ryze.ai<br />
                    Address: NEW DELHI<br />
                    For more information, see our{' '}
                    <Link href="/privacy-policy" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                      Privacy Policy
                    </Link>
                    {' '}and{' '}
                    <Link href="/security" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                      Security
                    </Link>
                    {' '}pages.
                  </p>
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

