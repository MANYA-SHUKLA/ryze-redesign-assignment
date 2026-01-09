export default function Showcase() {
  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            See Your Performance
            <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              In Real-Time
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful dashboards and insights that help you make data-driven decisions.
          </p>
        </div>

        {/* Mock Dashboard */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-700">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-white text-xl font-bold mb-2">Campaign Performance</h3>
                <p className="text-gray-400 text-sm">Last 30 days</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-lg text-sm font-semibold">
                  +63% ROAS
                </div>
                <div className="bg-indigo-500/20 text-indigo-400 px-4 py-2 rounded-lg text-sm font-semibold">
                  Optimizing
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'CTR', value: '4.2%', change: '+60%', color: 'green' },
                { label: 'CPC', value: '$0.45', change: '-60%', color: 'green' },
                { label: 'ROAS', value: '3.8x', change: '+90%', color: 'green' },
                { label: 'Spend', value: '$12.5K', change: '+25%', color: 'blue' },
              ].map((stat, index) => (
                <div key={index} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                  <div className="text-gray-400 text-xs mb-1">{stat.label}</div>
                  <div className="text-white text-2xl font-bold mb-1">{stat.value}</div>
                  <div className={`text-${stat.color}-400 text-xs font-semibold`}>{stat.change}</div>
                </div>
              ))}
            </div>

            {/* Chart Area */}
            <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="text-white font-semibold">Performance Trend</div>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                  <span className="text-gray-400 text-sm">Revenue</span>
                  <div className="w-3 h-3 bg-purple-500 rounded-full ml-4"></div>
                  <span className="text-gray-400 text-sm">Spend</span>
                </div>
              </div>
              {/* Mock Chart */}
              <div className="h-48 bg-gradient-to-t from-indigo-500/20 to-transparent rounded-lg flex items-end justify-around p-4">
                {[60, 75, 65, 85, 70, 90, 80, 95, 85, 100, 90, 105].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 mx-1 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t"
                    style={{ height: `${height}%` }}
                  ></div>
                ))}
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="mt-8 bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-2xl">🤖</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-semibold mb-2">AI Recommendation</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Campaign &quot;Summer Sale 2024&quot; is performing 3x above average. Consider increasing budget by 40% to scale this winner.
                  </p>
                  <button className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold">
                    Apply Recommendation →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: '📊', title: 'Real-Time Analytics', desc: 'Live performance tracking' },
            { icon: '🎯', title: 'AI Insights', desc: 'Actionable recommendations' },
            { icon: '📈', title: 'Custom Reports', desc: 'Automated weekly summaries' },
          ].map((feature, index) => (
            <div key={index} className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100">
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

