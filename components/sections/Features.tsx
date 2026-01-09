import Link from 'next/link';

const features = [
  {
    icon: '⚡',
    title: 'Continuous Optimization',
    description: 'Ryze monitors bids, targeting, keywords, creatives, and budgets in real time — making micro-adjustments every hour.',
  },
  {
    icon: '🎨',
    title: 'AI Creative Intelligence',
    description: 'Generate, score, and iterate ad creatives using performance data, not guesses.',
  },
  {
    icon: '⚖️',
    title: 'Smart Budget Rebalancing',
    description: 'Automatically shifts spend from underperforming campaigns to winning ones.',
  },
  {
    icon: '📊',
    title: 'Competitive Benchmarking',
    description: 'See how your ads perform relative to competitors in your industry.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Core Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/features"
            className="inline-flex items-center px-6 py-3 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
          >
            Explore All Features
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

