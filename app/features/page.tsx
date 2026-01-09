import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const detailedFeatures = [
  {
    category: 'Campaign Optimization',
    icon: '⚡',
    description: 'AI-powered optimization that continuously improves your ad performance across all platforms.',
    features: [
      {
        title: '24/7 Campaign Monitoring',
        description: 'Our AI agents continuously monitor your campaigns across all platforms, making real-time adjustments to maximize performance.',
      },
      {
        title: 'Keyword Optimization',
        description: 'Automatically fine-tune keywords, negative keywords, and search terms to improve relevance and reduce wasted spend.',
      },
      {
        title: 'Targeting Optimization',
        description: 'AI-powered audience targeting that learns from your best-performing segments and expands to similar high-value audiences.',
      },
      {
        title: 'Bid Management',
        description: 'AI adjusts bids in real-time based on conversion probability, competition, and historical performance data.',
      },
    ],
  },
  {
    category: 'AI Creatives',
    icon: '🎨',
    description: 'Generate, test, and optimize ad creatives using AI that understands what converts.',
    features: [
      {
        title: 'Automated Ad Creation',
        description: 'Generate high-performing ad creatives using AI that understands your brand voice, target audience, and campaign goals.',
      },
      {
        title: 'Multi-Format Support',
        description: 'Create ads optimized for each platform—from Facebook carousels to Google search ads to TikTok videos.',
      },
      {
        title: 'Creative Testing',
        description: 'A/B test and optimize ad creatives automatically, identifying winning combinations of images, copy, and CTAs.',
      },
      {
        title: 'Brand Consistency',
        description: 'Maintain brand guidelines across all generated creatives while testing variations that drive performance.',
      },
    ],
  },
  {
    category: 'Budget Automation',
    icon: '💰',
    description: 'Automatically rebalance budgets to maximize ROI and minimize wasted spend.',
    features: [
      {
        title: 'Real-Time Budget Rebalancing',
        description: 'Automatically shift budgets from underperforming campaigns to winners, maximizing ROI across your entire account.',
      },
      {
        title: 'Spend Forecasting',
        description: 'Predict future performance and recommend budget allocations to hit your revenue and ROAS goals.',
      },
      {
        title: 'Waste Detection',
        description: 'Identify and pause campaigns that are burning budget without results, before you notice.',
      },
      {
        title: 'Scale Recommendations',
        description: 'Get AI-powered suggestions on which campaigns to scale based on performance trends.',
      },
    ],
  },
  {
    category: 'Reporting',
    icon: '📊',
    description: 'Comprehensive insights and automated reports that tell you what matters.',
    features: [
      {
        title: 'Automated Audits',
        description: 'Get instant ad account reviews that identify issues like double-counting conversions, exhausted audiences, or misconfigured pixels.',
      },
      {
        title: 'Automated Reporting',
        description: 'Receive comprehensive reports automatically, highlighting key metrics, trends, and recommendations.',
      },
      {
        title: 'Performance Dashboards',
        description: 'Real-time dashboards showing ROAS, CTR, CPC, and other key metrics across all platforms.',
      },
      {
        title: 'Custom Reports',
        description: 'Generate custom reports tailored to your specific needs and KPIs.',
      },
    ],
  },
  {
    category: 'Competitive Benchmarking',
    icon: '📈',
    description: 'See how your ads perform relative to competitors and industry standards.',
    features: [
      {
        title: 'Industry Comparisons',
        description: 'Compare your performance against industry standards to identify opportunities for improvement.',
      },
      {
        title: 'Competitor Analysis',
        description: 'Understand how your campaigns stack up against competitors in your space.',
      },
      {
        title: 'Benchmark Reports',
        description: 'Get detailed reports showing where you excel and where you can improve.',
      },
      {
        title: 'Trend Analysis',
        description: 'Track performance trends over time and see how you compare to market averages.',
      },
    ],
  },
];

export default function FeaturesPage() {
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
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold mb-8">
                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2 animate-pulse"></span>
                Complete Feature Suite
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Powerful Features for
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Modern Ad Management
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Everything you need to automate, optimize, and scale your paid advertising across all platforms.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Get Started Free
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold text-lg border-2 border-gray-200 hover:border-indigo-300 transition-all shadow-sm hover:shadow-md"
                >
                  Book a Demo
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {detailedFeatures.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-20 last:mb-0">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                    <span className="text-3xl">{category.icon}</span>
                  </div>
                  <div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">{category.category}</h2>
                    <p className="text-lg text-gray-600 mt-2">{category.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {category.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="group p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="flex items-start mb-4">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                      </div>
                      <p className="text-gray-600 leading-relaxed ml-5">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-indigo-600 to-purple-600">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Transform Your Ad Performance?
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                Join 230+ customers who are already seeing +60% CTR, -60% CPC, and +90% ROI improvements.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold text-lg hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-transparent text-white rounded-lg font-semibold text-lg border-2 border-white hover:bg-white/10 transition-all"
                >
                  Schedule a Demo
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

