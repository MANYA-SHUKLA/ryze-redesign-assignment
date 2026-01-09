import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 min-h-screen flex items-center">
      {/* Enhanced Background decoration with more depth */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob animation-delay-6000"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="text-center lg:text-left">
              {/* Badge with animation */}
              <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 text-sm font-semibold mb-8 shadow-sm hover:shadow-md transition-shadow">
                <span className="w-2.5 h-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mr-2 animate-pulse"></span>
                AI-Powered Ad Management Platform
                <span className="ml-2 text-xs">✨</span>
              </div>

              {/* Main Heading with better typography */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-gray-900 mb-6 leading-[1.1]">
            Stop Losing Money on Ads.
            <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
              Let AI Optimize Them 24/7.
            </span>
          </h1>

              {/* Subheading */}
              <p className="text-xl sm:text-2xl text-gray-700 mb-10 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Ryze is an AI-powered paid ads agent that continuously monitors, optimizes, and scales your campaigns across Meta, Google, and more — without manual intervention.
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-6 mb-10 justify-center lg:justify-start">
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">+90%</div>
                  <div className="text-sm text-gray-600">ROI Improvement</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">-60%</div>
                  <div className="text-sm text-gray-600">Cost Reduction</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">24/7</div>
                  <div className="text-sm text-gray-600">AI Monitoring</div>
                </div>
              </div>

              {/* CTA Buttons with enhanced styling */}
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all shadow-xl hover:shadow-indigo-500/50 transform hover:-translate-y-1 flex items-center justify-center gap-2 relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="text-2xl">👉</span>
                    Book a Free Ad Audit
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </Link>
                <Link
                  href="/how-it-works"
                  className="w-full sm:w-auto px-8 py-4 bg-white/90 backdrop-blur-sm text-gray-900 rounded-xl font-bold text-lg border-2 border-gray-200 hover:border-indigo-400 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  See How It Works
                </Link>
              </div>
            </div>

            {/* Right Column - Visual Dashboard Preview */}
            <div className="relative hidden lg:block">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-3xl blur-3xl opacity-30 transform rotate-6"></div>
                
                {/* Dashboard mockup */}
                <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-6 transform hover:scale-[1.02] transition-transform duration-300">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold">R</span>
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">Campaign Performance</div>
                          <div className="text-xs text-gray-500">Last 30 days</div>
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        +24.5%
                      </div>
                    </div>
                    
                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-4">
                        <div className="text-xs text-gray-600 mb-1">ROAS</div>
                        <div className="text-2xl font-bold text-indigo-600">4.8x</div>
                        <div className="text-xs text-green-600 mt-1">↑ +18%</div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
                        <div className="text-xs text-gray-600 mb-1">CTR</div>
                        <div className="text-2xl font-bold text-purple-600">3.2%</div>
                        <div className="text-xs text-green-600 mt-1">↑ +25%</div>
                      </div>
                      <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-4">
                        <div className="text-xs text-gray-600 mb-1">CPC</div>
                        <div className="text-2xl font-bold text-pink-600">$0.38</div>
                        <div className="text-xs text-green-600 mt-1">↓ -12%</div>
                      </div>
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                        <div className="text-xs text-gray-600 mb-1">Spend</div>
                        <div className="text-2xl font-bold text-blue-600">$24K</div>
                        <div className="text-xs text-gray-600 mt-1">Optimized</div>
                      </div>
                    </div>

                    {/* Chart preview */}
                    <div className="h-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-end justify-between gap-1 p-3">
                      {[65, 72, 68, 85, 78, 92, 88, 95].map((height, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-indigo-600 to-purple-600 rounded-t"
                          style={{ height: `${height}%` }}
                        ></div>
                      ))}
                    </div>

                    {/* AI Status */}
                    <div className="flex items-center gap-2 pt-2 border-t border-gray-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-gray-600">AI actively optimizing 12 campaigns</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

