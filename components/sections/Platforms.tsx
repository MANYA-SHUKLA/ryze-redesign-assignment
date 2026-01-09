const platforms = [
  {
    name: 'Meta Ads',
    description: 'Facebook & Instagram',
    icon: '📘',
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'Google Ads',
    description: 'Search, Display, YouTube',
    icon: '🔍',
    color: 'from-blue-400 to-blue-500',
  },
  {
    name: 'TikTok Ads',
    description: 'Video & Display',
    icon: '🎵',
    color: 'from-black to-gray-800',
  },
  {
    name: 'LinkedIn Ads',
    description: 'B2B & Professional',
    icon: '💼',
    color: 'from-blue-600 to-blue-700',
  },
  {
    name: 'Snapchat Ads',
    description: 'Stories & AR',
    icon: '👻',
    color: 'from-yellow-400 to-yellow-500',
  },
  {
    name: 'Pinterest Ads',
    description: 'Visual Discovery',
    icon: '📌',
    color: 'from-red-500 to-red-600',
  },
];

export default function Platforms() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            One Platform,
            <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              All Your Ad Channels
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Manage and optimize all your paid advertising from one unified dashboard.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {platforms.map((platform, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform`}>
                {platform.icon}
              </div>
              <h3 className="text-center font-bold text-gray-900 mb-1">{platform.name}</h3>
              <p className="text-center text-sm text-gray-600">{platform.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">And more platforms coming soon...</p>
          <a
            href="#contact"
            className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors inline-flex items-center"
          >
            Request a platform
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

