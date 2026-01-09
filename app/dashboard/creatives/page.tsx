import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const creatives = [
  {
    id: 1,
    name: 'Summer Sale Banner',
    platform: 'Meta',
    campaign: 'Summer Sale - Meta',
    ctr: 3.2,
    cpc: 0.38,
    roas: 5.8,
    spend: 2450,
    status: 'performing',
    thumbnail: '🎨',
  },
  {
    id: 2,
    name: 'Product Video Ad',
    platform: 'TikTok',
    campaign: 'Brand Awareness - TikTok',
    ctr: 4.1,
    cpc: 0.52,
    roas: 4.2,
    spend: 1890,
    status: 'performing',
    thumbnail: '🎬',
  },
  {
    id: 3,
    name: 'Static Image Ad',
    platform: 'Google',
    campaign: 'Product Launch - Google',
    ctr: 0.4,
    cpc: 1.2,
    roas: 1.8,
    spend: 890,
    status: 'underperforming',
    thumbnail: '🖼️',
  },
  {
    id: 4,
    name: 'Carousel Ad',
    platform: 'Meta',
    campaign: 'Retargeting - Meta',
    ctr: 2.8,
    cpc: 0.45,
    roas: 4.5,
    spend: 1520,
    status: 'performing',
    thumbnail: '🎠',
  },
  {
    id: 5,
    name: 'Story Ad',
    platform: 'Meta',
    campaign: 'Summer Sale - Meta',
    ctr: 3.9,
    cpc: 0.35,
    roas: 6.2,
    spend: 2100,
    status: 'top-performer',
    thumbnail: '📱',
  },
  {
    id: 6,
    name: 'Search Ad',
    platform: 'Google',
    campaign: 'Product Launch - Google',
    ctr: 2.1,
    cpc: 0.68,
    roas: 3.9,
    spend: 1340,
    status: 'performing',
    thumbnail: '🔍',
  },
];

export default function CreativesPage() {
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
                <span className="text-gray-900 font-semibold">Creative Analysis</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Creative Performance</h1>
              <p className="text-gray-600">Analyze and optimize your ad creatives for maximum performance</p>
            </div>
          </div>
        </section>

        {/* Summary Stats */}
        <section className="py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="text-sm text-gray-600 mb-2">Total Creatives</div>
                <div className="text-3xl font-bold text-gray-900">{creatives.length}</div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="text-sm text-gray-600 mb-2">Avg CTR</div>
                <div className="text-3xl font-bold text-indigo-600">2.8%</div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="text-sm text-gray-600 mb-2">Avg ROAS</div>
                <div className="text-3xl font-bold text-green-600">4.4x</div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="text-sm text-gray-600 mb-2">Top Performers</div>
                <div className="text-3xl font-bold text-purple-600">
                  {creatives.filter((c) => c.status === 'top-performer').length}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Creatives Grid */}
        <section className="py-8 pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">All Creatives</h2>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-sm text-gray-600">All Platforms</span>
                <span className="text-sm text-gray-600">•</span>
                <span className="text-sm text-gray-600">All Status</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {creatives.map((creative) => (
                <div
                  key={creative.id}
                  className="bg-white rounded-xl border-2 border-gray-200 shadow-sm overflow-hidden"
                >
                  {/* Thumbnail */}
                  <div className="h-48 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                    <div className="text-6xl">{creative.thumbnail}</div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">{creative.name}</h3>
                        <div className="text-sm text-gray-600">{creative.campaign}</div>
                      </div>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          creative.status === 'top-performer'
                            ? 'bg-green-100 text-green-700'
                            : creative.status === 'performing'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {creative.status === 'top-performer'
                          ? 'Top'
                          : creative.status === 'performing'
                          ? 'Good'
                          : 'Low'}
                      </span>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div>
                        <div className="text-xs text-gray-600 mb-1">CTR</div>
                        <div className="font-bold text-gray-900">{creative.ctr}%</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600 mb-1">CPC</div>
                        <div className="font-bold text-gray-900">${creative.cpc}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600 mb-1">ROAS</div>
                        <div className="font-bold text-indigo-600">{creative.roas}x</div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <span className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold text-center">
                        View Details
                      </span>
                      {creative.status === 'underperforming' && (
                        <span className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-semibold">
                          Pause
                        </span>
                      )}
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

