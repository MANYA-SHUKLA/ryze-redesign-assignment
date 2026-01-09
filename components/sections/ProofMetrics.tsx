export default function ProofMetrics() {
  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Real Results from
            <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Real Accounts
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
          {[
            { icon: '📈', metric: '+60%', label: 'CTR increase' },
            { icon: '💰', metric: '-60%', label: 'CPC reduction' },
            { icon: '🚀', metric: '+90%', label: 'ROI improvement' },
            { icon: '⏱️', metric: '-90%', label: 'time spent managing ads' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all text-center"
            >
              <div className="text-5xl mb-4">{stat.icon}</div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">{stat.metric}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-lg text-gray-700 font-semibold">
            Trusted by <span className="text-indigo-600">230+ teams</span> managing <span className="text-indigo-600">$10M+</span> in ad spend.
          </p>
        </div>
      </div>
    </section>
  );
}

