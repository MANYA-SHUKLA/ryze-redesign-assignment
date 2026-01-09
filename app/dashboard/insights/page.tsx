import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const recommendations = [
  {
    priority: 'high',
    category: 'Budget Optimization',
    title: 'Increase budget for top performer',
    description: 'Your "Summer Sale - Meta" campaign is generating 5.2x ROAS. Increasing budget by 30% could generate an additional $1,200 in revenue.',
    impact: 'High',
    effort: 'Low',
    action: 'Apply Now',
  },
  {
    priority: 'high',
    category: 'Creative Optimization',
    title: 'Pause underperforming creative',
    description: 'Creative #3 in "Product Launch - Google" has CTR below 0.5% and is wasting $450/week. Pausing it will improve overall campaign performance.',
    impact: 'Medium',
    effort: 'Low',
    action: 'Pause Creative',
  },
  {
    priority: 'medium',
    category: 'Audience Targeting',
    title: 'Expand lookalike audience',
    description: 'Your lookalike audience is performing well. Expanding it from 1% to 2% similarity could increase reach by 40% while maintaining quality.',
    impact: 'Medium',
    effort: 'Medium',
    action: 'Expand Audience',
  },
  {
    priority: 'medium',
    category: 'Bid Strategy',
    title: 'Optimize bid strategy',
    description: 'Switching to "Target ROAS" bid strategy for "Brand Awareness - TikTok" could improve efficiency by 15% based on historical data.',
    impact: 'Medium',
    effort: 'Low',
    action: 'Update Strategy',
  },
  {
    priority: 'low',
    category: 'Timing Optimization',
    title: 'Adjust ad scheduling',
    description: 'Your ads perform 25% better during evening hours. Adjusting schedule to focus on peak times could improve ROAS.',
    impact: 'Low',
    effort: 'Low',
    action: 'Adjust Schedule',
  },
];

export default function InsightsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
        {/* Page Header */}
        <section className="pt-32 pb-8 bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-gray-600">Dashboard</span>
                <span className="text-gray-400">/</span>
                <span className="text-gray-900 font-semibold">AI Insights</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">AI Recommendations</h1>
              <p className="text-gray-600">Actionable insights powered by AI analysis of your ad performance</p>
            </div>
          </div>
        </section>

        {/* Insights Summary */}
        <section className="py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="text-sm text-gray-600 mb-2">Total Recommendations</div>
                <div className="text-3xl font-bold text-gray-900">{recommendations.length}</div>
                <div className="text-sm text-gray-600 mt-2">5 high priority</div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="text-sm text-gray-600 mb-2">Potential Impact</div>
                <div className="text-3xl font-bold text-green-600">+$2,400</div>
                <div className="text-sm text-gray-600 mt-2">Estimated monthly revenue</div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="text-sm text-gray-600 mb-2">Time Saved</div>
                <div className="text-3xl font-bold text-indigo-600">18 hrs</div>
                <div className="text-sm text-gray-600 mt-2">Per week with automation</div>
              </div>
            </div>
          </div>
        </section>

        {/* Recommendations List */}
        <section className="py-8 pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recommended Actions</h2>
              <p className="text-sm text-gray-600 mt-1">All Priorities</p>
            </div>

            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border-2 border-gray-200 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        rec.priority === 'high'
                          ? 'bg-red-100'
                          : rec.priority === 'medium'
                          ? 'bg-yellow-100'
                          : 'bg-blue-100'
                      }`}
                    >
                      {rec.priority === 'high' ? (
                        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      ) : rec.priority === 'medium' ? (
                        <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${
                                rec.priority === 'high'
                                  ? 'bg-red-100 text-red-700'
                                  : rec.priority === 'medium'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-blue-100 text-blue-700'
                              }`}
                            >
                              {rec.priority.toUpperCase()} PRIORITY
                            </span>
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold">
                              {rec.category}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{rec.title}</h3>
                          <p className="text-gray-700 mb-4">{rec.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Impact: </span>
                            <span className="font-semibold text-gray-900">{rec.impact}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Effort: </span>
                            <span className="font-semibold text-gray-900">{rec.effort}</span>
                          </div>
                        </div>
                        <span className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg">
                          {rec.action}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

