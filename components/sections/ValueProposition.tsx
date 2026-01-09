import Link from 'next/link';

export default function ValueProposition() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Meet Ryze — Your
              <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                AI Ads Operator
              </span>
            </h2>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Ryze acts like a dedicated AI growth analyst that never sleeps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {[
              {
                icon: '👁️',
                title: 'Watches every campaign continuously',
                description: '24/7 monitoring across all your ad accounts and platforms.',
                gradient: 'from-indigo-500 to-indigo-600',
              },
              {
                icon: '🔍',
                title: 'Detects waste before humans notice',
                description: 'AI identifies performance issues in real-time, not days later.',
                gradient: 'from-purple-500 to-purple-600',
              },
              {
                icon: '⚖️',
                title: 'Rebalances budgets automatically',
                description: 'Shifts spend from losers to winners without manual intervention.',
                gradient: 'from-pink-500 to-pink-600',
              },
              {
                icon: '📈',
                title: 'Improves ROAS without increasing spend',
                description: 'Gets more results from the same budget through intelligent optimization.',
                gradient: 'from-blue-500 to-blue-600',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all transform hover:-translate-y-1 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center text-3xl mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-10 border-2 border-indigo-100 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <p className="text-2xl text-gray-900 font-bold mb-6 leading-relaxed">
                Think of Ryze as <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">ChatGPT for Paid Ads</span> — but connected directly to your ad accounts.
              </p>
              <Link
                href="/how-it-works"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold hover:shadow-2xl transition-all shadow-xl hover:shadow-indigo-500/50 transform hover:-translate-y-0.5"
              >
                See How It Works
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

