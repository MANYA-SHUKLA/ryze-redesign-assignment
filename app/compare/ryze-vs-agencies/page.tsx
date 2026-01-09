import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const comparison = [
  {
    feature: 'Cost',
    ryze: 'Pricing tied to ad spend - scales with you',
    agencies: '$5K-$20K+ monthly retainers regardless of spend',
    winner: 'ryze',
  },
  {
    feature: 'Availability',
    ryze: '24/7 monitoring and optimization',
    agencies: 'Business hours only, often delayed responses',
    winner: 'ryze',
  },
  {
    feature: 'Speed of Optimization',
    ryze: 'Real-time adjustments every hour',
    agencies: 'Weekly or monthly reviews',
    winner: 'ryze',
  },
  {
    feature: 'Transparency',
    ryze: 'Every action logged and explained',
    agencies: 'Black box - unclear what they\'re doing',
    winner: 'ryze',
  },
  {
    feature: 'Scalability',
    ryze: 'Handles any budget size automatically',
    agencies: 'Requires hiring more people as you scale',
    winner: 'ryze',
  },
  {
    feature: 'Consistency',
    ryze: 'Same quality regardless of account size',
    agencies: 'Quality varies by account manager',
    winner: 'ryze',
  },
  {
    feature: 'Data-Driven',
    ryze: 'Decisions based on millions of data points',
    agencies: 'Relies on individual experience',
    winner: 'ryze',
  },
  {
    feature: 'No Sleep',
    ryze: 'Never stops working',
    agencies: 'Team members sleep, take vacations',
    winner: 'ryze',
  },
];

export default function RyzeVsAgenciesPage() {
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
                Competitive Positioning
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Ryze vs.
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Traditional Agencies
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Why AI-powered optimization beats expensive agency retainers.
              </p>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                {/* Header */}
                <div className="grid grid-cols-3 gap-4 bg-gradient-to-r from-gray-50 to-indigo-50 p-6 border-b border-gray-200">
                  <div className="font-bold text-gray-900">Feature</div>
                  <div className="text-center">
                    <div className="font-bold text-indigo-600">Ryze AI</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-gray-600">Agencies</div>
                  </div>
                </div>

                {/* Comparison Rows */}
                <div className="divide-y divide-gray-200">
                  {comparison.map((item, index) => (
                    <div key={index} className="grid grid-cols-3 gap-4 p-6 hover:bg-gray-50 transition-colors">
                      <div className="font-semibold text-gray-900">{item.feature}</div>
                      <div className={`text-sm ${item.winner === 'ryze' ? 'text-indigo-700 font-semibold' : 'text-gray-600'}`}>
                        {item.ryze}
                        {item.winner === 'ryze' && (
                          <span className="ml-2 text-green-600">✓</span>
                        )}
                      </div>
                      <div className={`text-sm ${item.winner === 'agencies' ? 'text-indigo-700 font-semibold' : 'text-gray-600'}`}>
                        {item.agencies}
                        {item.winner === 'agencies' && (
                          <span className="ml-2 text-green-600">✓</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Differentiators */}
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
                  Why Ryze Wins
                </h2>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: 'Cost Efficiency',
                    description: 'Agencies charge $5K-$20K+ monthly retainers. Ryze pricing scales with your ad spend, so you only pay more when you grow. Most customers save 50-70% compared to agency fees.',
                  },
                  {
                    title: '24/7 Optimization',
                    description: 'Agencies work business hours. Ryze never sleeps. While your agency account manager is sleeping, Ryze is optimizing your campaigns in real-time.',
                  },
                  {
                    title: 'No Human Error',
                    description: 'Agencies rely on individual account managers who make mistakes, miss opportunities, and have bad days. Ryze is consistent, data-driven, and never gets tired.',
                  },
                  {
                    title: 'Instant Scalability',
                    description: 'Scaling with agencies means hiring more people, onboarding delays, and inconsistent quality. Ryze handles any budget size instantly with the same quality.',
                  },
                ].map((point, index) => (
                  <div key={index} className="bg-white rounded-xl p-8 border border-gray-100 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{point.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{point.description}</p>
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
                Ready to Replace Your Agency?
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                Get better results at a fraction of the cost. Book a demo to see how Ryze compares to your current agency.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
                >
                  Book a Demo
                </Link>
                <Link
                  href="/contact"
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

