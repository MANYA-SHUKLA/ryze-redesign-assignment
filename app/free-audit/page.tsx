'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useState } from 'react';

const auditChecks = [
  {
    icon: '💸',
    title: 'Wasted Spend',
    description: 'Identify campaigns and ads burning budget without results',
    details: 'Find campaigns with high spend but zero or low conversions',
  },
  {
    icon: '🔧',
    title: 'Broken Tracking',
    description: 'Detect conversion tracking issues preventing accurate measurement',
    details: 'Spot misconfigured pixels, double-counting, or missing conversions',
  },
  {
    icon: '👥',
    title: 'Audience Saturation',
    description: 'Find audiences that have been over-targeted and stopped converting',
    details: 'Identify exhausted audiences that need refreshing or replacement',
  },
  {
    icon: '📉',
    title: 'Creative Fatigue',
    description: 'Spot ad creatives that stopped performing but are still running',
    details: 'Find ads with declining CTR and conversion rates',
  },
  {
    icon: '⚙️',
    title: 'Platform Misconfigurations',
    description: 'Discover settings that are hurting performance',
    details: 'Identify bid strategies, targeting, or budget settings causing issues',
  },
  {
    icon: '💰',
    title: 'Budget Inefficiencies',
    description: 'See where your budget could be better allocated',
    details: 'Find opportunities to shift spend from losers to winners',
  },
];

const sampleInsights = [
  {
    finding: '3 campaigns wasting $2,400/month',
    impact: 'Could save $2,400/month by pausing these campaigns',
    recommendation: 'Pause campaigns with 0 conversions in last 30 days',
  },
  {
    finding: 'Creative fatigue detected in 5 ads',
    impact: 'These ads have CTR below 0.5% but still spending $800/week',
    recommendation: 'Refresh or pause underperforming creatives',
  },
  {
    finding: 'Audience overlap causing 40% wasted spend',
    impact: 'Multiple campaigns targeting same exhausted audience',
    recommendation: 'Consolidate campaigns or refresh audience targeting',
  },
];

export default function FreeAuditPage() {
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    platform: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessPopup(true);
    setFormData({
      name: '',
      email: '',
      company: '',
      platform: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const closePopup = () => {
    setShowSuccessPopup(false);
  };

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
                Free Lead Magnet
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Get Your Free
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Ad Account Audit
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-4 max-w-2xl mx-auto font-medium">
                Discover exactly where you&apos;re losing money — in minutes, not months.
              </p>
              <p className="text-lg text-gray-600 max-w-xl mx-auto">
                Zero commitment. No credit card required. Just actionable insights.
              </p>
            </div>
          </div>
        </section>

        {/* What the Audit Checks */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  What the Audit Checks
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Our AI analyzes your ad accounts across 6 critical areas to find hidden issues.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {auditChecks.map((check, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-100 hover:border-indigo-200 hover:shadow-lg transition-all"
                  >
                    <div className="text-4xl mb-4">{check.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{check.title}</h3>
                    <p className="text-gray-700 text-sm mb-2">{check.description}</p>
                    <p className="text-gray-600 text-xs italic">{check.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sample Audit Insights */}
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
                  Sample Audit Insights
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  See the type of actionable findings you&apos;ll receive.
                </p>
              </div>

              <div className="space-y-6">
                {sampleInsights.map((insight, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 border-l-4 border-indigo-600 shadow-lg"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{insight.finding}</h3>
                        <p className="text-gray-700 mb-3">{insight.impact}</p>
                        <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-100">
                          <p className="text-sm font-semibold text-indigo-900">
                            💡 Recommendation: {insight.recommendation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Connect Ad Account */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-10 lg:p-12 text-white shadow-2xl">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get Your Free Audit</h2>
                  <p className="text-xl text-indigo-100 mb-2">
                    Connect your ad account (read-only access)
                  </p>
                  <p className="text-lg text-indigo-200">
                    Zero commitment. No credit card required.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:bg-white/20 focus:border-white/40 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:bg-white/20 focus:border-white/40 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Company Name (Optional)"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:bg-white/20 focus:border-white/40 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <select
                      name="platform"
                      value={formData.platform}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:bg-white/20 focus:border-white/40 outline-none transition-all"
                    >
                      <option value="" className="text-gray-900">Select Platform</option>
                      <option value="meta" className="text-gray-900">Meta (Facebook & Instagram)</option>
                      <option value="google" className="text-gray-900">Google Ads</option>
                      <option value="tiktok" className="text-gray-900">TikTok Ads</option>
                      <option value="linkedin" className="text-gray-900">LinkedIn Ads</option>
                      <option value="multiple" className="text-gray-900">Multiple Platforms</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-white text-indigo-600 rounded-lg font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl"
                  >
                    Connect Ad Account & Get Free Audit
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-sm text-indigo-200">
                    🔒 Your data is secure. We use read-only access and never make changes without your permission.
                  </p>
                </div>
              </div>

              {/* Zero Commitment Messaging */}
              <div className="mt-8 text-center">
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-50 rounded-full border border-green-200">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm font-semibold text-green-700">
                    Zero commitment • No credit card • No sales pressure
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Popup Modal */}
        {showSuccessPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all">
              <div className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Audit Request Submitted!</h3>
                <p className="text-gray-600 mb-8">
                  We&apos;ll analyze your ad account and send you a detailed audit report within 24 hours. Check your email for next steps.
                </p>
                <button
                  onClick={closePopup}
                  className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

