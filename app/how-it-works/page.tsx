import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const steps = [
  {
    number: '01',
    title: 'Account Intelligence',
    description: 'Ryze securely connects to your ad accounts and builds a performance baseline.',
    audits: [
      'Conversion tracking accuracy',
      'Audience overlap',
      'Creative fatigue',
      'Budget inefficiencies',
      'Platform misconfigurations',
    ],
    note: 'This happens automatically, without setup complexity.',
  },
  {
    number: '02',
    title: 'Always-On Optimization Engine',
    description: 'Once live, Ryze continuously:',
    actions: [
      'Adjusts bids and budgets',
      'Refines targeting segments',
      'Scales high-ROAS creatives',
      'Pauses wasteful spend',
    ],
    note: 'No dashboards to babysit. No alerts to chase.',
  },
  {
    number: '03',
    title: 'AI Creative Analysis',
    description: 'Ryze analyzes:',
    analyses: [
      'Hooks',
      'CTAs',
      'Messaging angles',
      'Visual fatigue',
    ],
    note: 'It identifies what converts — and what silently burns budget.',
  },
  {
    number: '04',
    title: 'Natural Language Insights',
    description: 'Ask Ryze questions like:',
    questions: [
      '&quot;Why did ROAS drop yesterday?&quot;',
      '&quot;Which creatives are wasting spend?&quot;',
      '&quot;What should I scale this week?&quot;',
    ],
    note: 'Ryze responds with clear explanations, not charts without context.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Header />
      <main>
        {/* Intro Section */}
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
                Product Deep Dive
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                How Ryze Optimizes Ads
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Better Than Humans
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-4 max-w-3xl mx-auto font-medium">
                Paid ads fail at scale because humans can&apos;t react fast enough.
              </p>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Ryze uses AI agents trained on millions of ad performance signals to make decisions continuously — not weekly, not daily, but in real time.
              </p>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-5xl mx-auto space-y-20">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  {/* Step Number Badge */}
                  <div className="flex items-start gap-6 mb-8">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                        {step.number}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Step {index + 1}: {step.title}
                      </h2>
                      <p className="text-xl text-gray-700 mb-6">{step.description}</p>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 shadow-lg">
                    {step.audits && (
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">It audits:</h3>
                        <ul className="space-y-3">
                          {step.audits.map((audit, auditIndex) => (
                            <li key={auditIndex} className="flex items-start">
                              <svg
                                className="w-6 h-6 text-indigo-600 mr-3 mt-0.5 flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="text-gray-700 text-lg">{audit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {step.actions && (
                      <div className="mb-6">
                        <ul className="space-y-3">
                          {step.actions.map((action, actionIndex) => (
                            <li key={actionIndex} className="flex items-start">
                              <svg
                                className="w-6 h-6 text-indigo-600 mr-3 mt-0.5 flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                              <span className="text-gray-700 text-lg">{action}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {step.analyses && (
                      <div className="mb-6">
                        <ul className="space-y-3">
                          {step.analyses.map((analysis, analysisIndex) => (
                            <li key={analysisIndex} className="flex items-start">
                              <svg
                                className="w-6 h-6 text-indigo-600 mr-3 mt-0.5 flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                              </svg>
                              <span className="text-gray-700 text-lg">{analysis}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {step.questions && (
                      <div className="mb-6">
                        <ul className="space-y-4">
                          {step.questions.map((question, questionIndex) => (
                            <li key={questionIndex} className="flex items-start">
                              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                                <span className="text-indigo-600 font-bold">?</span>
                              </div>
                              <span className="text-gray-700 text-lg italic">{question}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Note */}
                    {step.note && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-gray-600 italic">{step.note}</p>
                      </div>
                    )}
                  </div>

                  {/* Connecting Line (except last) */}
                  {index < steps.length - 1 && (
                    <div className="flex justify-center my-12">
                      <div className="w-1 h-16 bg-gradient-to-b from-indigo-200 to-purple-200 rounded-full"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reporting & Transparency Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-indigo-50 to-purple-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl p-10 lg:p-12 border border-gray-100 shadow-xl">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                    Reporting & Transparency
                  </h2>
                </div>
                <div className="space-y-6 text-center">
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Every action Ryze takes is logged, explained, and reversible.
                  </p>
                  <p className="text-xl text-gray-700 font-semibold">
                    You stay in control — AI does the heavy lifting.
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
                Ready to See Ryze in Action?
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                Get a free ad account audit and see exactly how Ryze can optimize your campaigns.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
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

