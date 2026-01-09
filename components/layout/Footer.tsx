import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full mix-blend-overlay filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-overlay filter blur-3xl"></div>
      </div>
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:20px_20px]"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-6">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-flex items-center space-x-2 mb-4 group">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/50 transition-all group-hover:scale-110">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Ryze.ai
              </span>
            </Link>
            <p className="text-gray-400 mb-4 text-xs leading-relaxed">
              AI-powered platform that automates paid ad management across Meta, Google, and more to improve ROI and reduce manual work.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-start gap-2">
                <svg className="w-3.5 h-3.5 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-gray-400 text-xs">NEW delhi</p>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:shuklamanya99@gmail.com" className="text-gray-400 hover:text-indigo-400 transition-colors text-xs">
                  shuklamanya99@gmail.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all transform hover:scale-110 shadow-lg hover:shadow-indigo-500/50" aria-label="Twitter">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all transform hover:scale-110 shadow-lg hover:shadow-indigo-500/50" aria-label="LinkedIn">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-bold mb-3 text-xs uppercase tracking-wider">Product</h3>
            <ul className="space-y-2">
              {[
                { href: '/how-it-works', label: 'How It Works' },
                { href: '/features', label: 'Features' },
                { href: '/ai-ad-agent', label: 'AI Ad Agent' },
                { href: '/solutions', label: 'Solutions' },
                { href: '/integrations', label: 'Integrations' },
                { href: '/pricing', label: 'Pricing' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-indigo-400 transition-colors text-xs flex items-center group">
                    <span className="w-0 group-hover:w-1.5 h-0.5 bg-indigo-400 mr-0 group-hover:mr-2 transition-all"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-bold mb-3 text-xs uppercase tracking-wider">Company</h3>
            <ul className="space-y-2">
              {[
                { href: '/about', label: 'About' },
                { href: '/case-studies', label: 'Case Studies' },
                { href: '/resources', label: 'Resources' },
                { href: '/roadmap', label: 'Roadmap' },
                { href: '/status', label: 'Status' },
                { href: '/security', label: 'Security' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-indigo-400 transition-colors text-xs flex items-center group">
                    <span className="w-0 group-hover:w-1.5 h-0.5 bg-indigo-400 mr-0 group-hover:mr-2 transition-all"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800/50 pt-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 mb-4">
            <p className="text-gray-500 text-xs">
              © {new Date().getFullYear()} Ryze.ai. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-3 text-xs">
              {[
                { href: '/privacy-policy', label: 'Privacy Policy' },
                { href: '/terms', label: 'Terms' },
                { href: '/cookies', label: 'Cookies' },
                { href: '/compare/ryze-vs-agencies', label: 'vs. Agencies' },
                { href: '/compare/ryze-vs-manual-ads', label: 'vs. Manual' },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="text-gray-500 hover:text-indigo-400 transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Made by Section */}
          <div className="text-center pt-4 border-t border-gray-800/50">
            <p className="text-gray-500 text-xs">
              Made with <span className="text-pink-500">❤️</span> by{' '}
              <span className="text-indigo-400 font-semibold">Manya Shukla</span>
            </p>
            <p className="text-gray-500 text-xs mt-1">
              <a href="mailto:shuklamanya99@gmail.com" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                shuklamanya99@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

