const stats = [
  {
    number: '230+',
    label: 'Active Customers',
    description: 'Businesses trusting Ryze AI',
    icon: '👥',
  },
  {
    number: '$10M+',
    label: 'Ad Budget Managed',
    description: 'Across all platforms',
    icon: '💰',
  },
  {
    number: '24/7',
    label: 'AI Optimization',
    description: 'Never stops working',
    icon: '🤖',
  },
  {
    number: '90%',
    label: 'Time Saved',
    description: 'On ad management',
    icon: '⏱️',
  },
];

export default function Stats() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Join hundreds of businesses already seeing incredible results with Ryze AI.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-indigo-100 mb-1">{stat.label}</div>
                <div className="text-sm text-indigo-200">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional metrics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <div className="text-3xl font-bold text-white mb-1">+60%</div>
            <div className="text-indigo-100">Average CTR Increase</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <div className="text-3xl font-bold text-white mb-1">-60%</div>
            <div className="text-indigo-100">Average CPC Reduction</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <div className="text-3xl font-bold text-white mb-1">+90%</div>
            <div className="text-indigo-100">Average ROI Improvement</div>
          </div>
        </div>
      </div>
    </section>
  );
}

