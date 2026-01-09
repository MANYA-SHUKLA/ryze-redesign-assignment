export default function ProblemStatement() {
  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            80% of Paid Ads Lose Money
            <span className="block text-red-600">— Here&apos;s Why</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Most ad accounts fail not because of bad products, but because of:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {[
            {
              icon: '⚙️',
              title: 'Complex platform settings no human can monitor 24/7',
              description: 'Hundreds of settings across multiple platforms that require constant attention.',
            },
            {
              icon: '⏱️',
              title: 'Slow reactions to performance drops',
              description: 'By the time you notice a campaign is failing, you\'ve already wasted budget.',
            },
            {
              icon: '💸',
              title: 'Budget leakage into exhausted audiences',
              description: 'Ads keep spending on audiences that have already seen your message too many times.',
            },
            {
              icon: '📉',
              title: 'Creatives that stop converting but keep spending',
              description: 'Old creatives continue running long after they\'ve stopped performing.',
            },
          ].map((problem, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 rounded-xl p-6 hover:shadow-lg transition-all"
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{problem.title}</h3>
              <p className="text-gray-600 text-sm">{problem.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gray-900 rounded-2xl p-8 text-white">
            <p className="text-xl font-semibold mb-2">
              Paid ads aren&apos;t &quot;set and forget&quot; — but teams treat them that way.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

