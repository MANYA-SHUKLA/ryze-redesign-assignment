import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const caseStudies = [
  {
    company: 'E-commerce Brand',
    industry: 'DTC Fashion',
    before: {
      ctr: '1.2%',
      roas: '2.1x',
      cpc: '$2.45',
      timeSpent: '20 hrs/week',
    },
    after: {
      ctr: '2.1%',
      roas: '4.3x',
      cpc: '$0.98',
      timeSpent: '2 hrs/week',
    },
    improvements: {
      ctr: '+75%',
      roas: '+105%',
      cpc: '-60%',
      timeSpent: '-90%',
    },
    testimonial: 'Ryze doubled our CTR and cut our CPC in half within the first month. We went from spending 20 hours a week on ads to just 2 hours.',
    author: 'Marketing Director',
  },
  {
    company: 'SaaS Startup',
    industry: 'B2B Software',
    before: {
      ctr: '0.8%',
      roas: '1.5x',
      cpc: '$5.20',
      timeSpent: '15 hrs/week',
    },
    after: {
      ctr: '1.4%',
      roas: '3.2x',
      cpc: '$2.10',
      timeSpent: '1.5 hrs/week',
    },
    improvements: {
      ctr: '+75%',
      roas: '+113%',
      cpc: '-60%',
      timeSpent: '-90%',
    },
    testimonial: 'Our ROAS jumped from 1.5x to 3.2x after Ryze identified and fixed tracking issues we didn\'t even know existed.',
    author: 'Growth Manager',
  },
  {
    company: 'Agency Client',
    industry: 'Digital Marketing',
    before: {
      ctr: '1.5%',
      roas: '2.8x',
      cpc: '$1.85',
      timeSpent: '25 hrs/week',
    },
    after: {
      ctr: '2.7%',
      roas: '5.1x',
      cpc: '$0.74',
      timeSpent: '2.5 hrs/week',
    },
    improvements: {
      ctr: '+80%',
      roas: '+82%',
      cpc: '-60%',
      timeSpent: '-90%',
    },
    testimonial: 'Ryze found issues in 10 minutes that took us months to identify. Our client\'s ROAS improved by 82% and we saved 90% of our time.',
    author: 'Performance Marketing Lead',
  },
];

export default function CaseStudiesPage() {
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
                Proof of Results
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Real Results from
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Real Accounts
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                See how businesses like yours are transforming their ad performance with Ryze AI.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto space-y-16">
              {caseStudies.map((study, index) => (
                <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 lg:p-12 border border-gray-100 shadow-xl">
                  {/* Header */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{study.company}</h2>
                        <p className="text-gray-600 mt-1">{study.industry}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500 mb-1">Results After</div>
                        <div className="text-2xl font-bold text-indigo-600">30 Days</div>
                      </div>
                    </div>
                  </div>

                  {/* Before vs After Comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Before */}
                    <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                      <h3 className="text-lg font-bold text-red-900 mb-4 flex items-center">
                        <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                        Before Ryze
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-700">CTR:</span>
                          <span className="font-bold text-gray-900">{study.before.ctr}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">ROAS:</span>
                          <span className="font-bold text-gray-900">{study.before.roas}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">CPC:</span>
                          <span className="font-bold text-gray-900">{study.before.cpc}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Time Spent:</span>
                          <span className="font-bold text-gray-900">{study.before.timeSpent}</span>
                        </div>
                      </div>
                    </div>

                    {/* After */}
                    <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                      <h3 className="text-lg font-bold text-green-900 mb-4 flex items-center">
                        <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                        After Ryze
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-700">CTR:</span>
                          <span className="font-bold text-green-700">{study.after.ctr}</span>
                          <span className="text-sm font-bold text-green-600 ml-2">{study.improvements.ctr}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">ROAS:</span>
                          <span className="font-bold text-green-700">{study.after.roas}</span>
                          <span className="text-sm font-bold text-green-600 ml-2">{study.improvements.roas}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">CPC:</span>
                          <span className="font-bold text-green-700">{study.after.cpc}</span>
                          <span className="text-sm font-bold text-green-600 ml-2">{study.improvements.cpc}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Time Spent:</span>
                          <span className="font-bold text-green-700">{study.after.timeSpent}</span>
                          <span className="text-sm font-bold text-green-600 ml-2">{study.improvements.timeSpent}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mr-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                          {study.author.charAt(0)}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700 italic mb-2">&ldquo;{study.testimonial}&rdquo;</p>
                        <p className="text-sm font-semibold text-gray-900">— {study.author}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Summary Stats */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-12">
                Average Results Across All Customers
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { metric: '+60%', label: 'CTR Improvement' },
                  { metric: '+90%', label: 'ROI Improvement' },
                  { metric: '-60%', label: 'CPC Reduction' },
                  { metric: '-90%', label: 'Time Saved' },
                ].map((stat, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                    <div className="text-4xl font-bold text-white mb-2">{stat.metric}</div>
                    <div className="text-indigo-100 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Ready to See Similar Results?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Book a free demo and see how Ryze can transform your ad performance.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                >
                  👉 Book a Demo
                </Link>
                <Link
                  href="/resources"
                  className="w-full sm:w-auto px-10 py-5 bg-white text-gray-900 rounded-lg font-bold text-lg border-2 border-gray-200 hover:border-indigo-300 transition-all"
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

