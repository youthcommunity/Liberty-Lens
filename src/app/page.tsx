import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-mint-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">LL</span>
                </div>
              </div>
              <div className="ml-4">
                <h1 className="text-xl font-bold text-gray-900">Liberty Lens</h1>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link href="/category/freedom" className="text-purple-600 hover:text-purple-800 px-3 py-2 rounded-md text-sm font-medium">
                  Freedom
                </Link>
                <Link href="/category/news" className="text-blue-600 hover:text-blue-800 px-3 py-2 rounded-md text-sm font-medium">
                  News
                </Link>
                <Link href="/category/technology" className="text-green-600 hover:text-green-800 px-3 py-2 rounded-md text-sm font-medium">
                  Technology
                </Link>
                <Link href="/about" className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium">
                  About
                </Link>
                <Link href="/contact" className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium">
                  Contact
                </Link>
                <Link href="/donate" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:from-purple-700 hover:to-blue-700">
                  Donate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <h1 className="relative text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Liberty Lens
              </span>
            </h1>
            <p className="relative text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Exploring the intersections of <span className="text-purple-600 font-semibold">Freedom</span>,{' '}
              <span className="text-blue-600 font-semibold">News</span>, and{' '}
              <span className="text-green-600 font-semibold">Technology</span> with thoughtful analysis and commentary.
            </p>
            <div className="relative flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/category/freedom" className="bg-purple-100 text-purple-700 px-8 py-3 rounded-full font-semibold hover:bg-purple-200 transition-colors border-2 border-purple-200">
                Explore Freedom
              </Link>
              <Link href="/category/news" className="bg-blue-100 text-blue-700 px-8 py-3 rounded-full font-semibold hover:bg-blue-200 transition-colors border-2 border-blue-200">
                Latest News
              </Link>
              <Link href="/category/technology" className="bg-green-100 text-green-700 px-8 py-3 rounded-full font-semibold hover:bg-green-200 transition-colors border-2 border-green-200">
                Tech Insights
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Cards Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Explore Our Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Freedom Card */}
            <div className="group relative bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-8 border-2 border-purple-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-200 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-purple-700 text-2xl font-bold">F</span>
                </div>
                <h3 className="text-2xl font-bold text-purple-900 mb-4">Freedom</h3>
                <p className="text-purple-700 mb-6">
                  Exploring personal liberties, constitutional rights, and freedom-focused topics including privacy, free speech, and civil liberties.
                </p>
                <div className="space-y-2">
                  <div className="text-sm text-purple-600">• Privacy & Digital Rights</div>
                  <div className="text-sm text-purple-600">• Free Speech & Expression</div>
                  <div className="text-sm text-purple-600">• Constitutional Analysis</div>
                  <div className="text-sm text-purple-600">• Civil Liberties</div>
                </div>
                <Link href="/category/freedom" className="inline-flex items-center text-purple-700 font-semibold mt-6 hover:text-purple-900">
                  Explore Freedom →
                </Link>
              </div>
            </div>

            {/* News Card */}
            <div className="group relative bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8 border-2 border-blue-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-200 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-blue-700 text-2xl font-bold">N</span>
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">News</h3>
                <p className="text-blue-700 mb-6">
                  Current events, political analysis, and news commentary with in-depth coverage of politics, world events, and investigative journalism.
                </p>
                <div className="space-y-2">
                  <div className="text-sm text-blue-600">• Political Analysis</div>
                  <div className="text-sm text-blue-600">• World Events</div>
                  <div className="text-sm text-blue-600">• Local News</div>
                  <div className="text-sm text-blue-600">• Investigative Reports</div>
                </div>
                <Link href="/category/news" className="inline-flex items-center text-blue-700 font-semibold mt-6 hover:text-blue-900">
                  Latest News →
                </Link>
              </div>
            </div>

            {/* Technology Card */}
            <div className="group relative bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-8 border-2 border-green-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-200 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-green-200 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-green-700 text-2xl font-bold">T</span>
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-4">Technology</h3>
                <p className="text-green-700 mb-6">
                  Tech innovations, digital trends, and technological advancements covering AI, digital privacy, cybersecurity, and tech reviews.
                </p>
                <div className="space-y-2">
                  <div className="text-sm text-green-600">• AI & Machine Learning</div>
                  <div className="text-sm text-green-600">• Digital Privacy</div>
                  <div className="text-sm text-green-600">• Cybersecurity</div>
                  <div className="text-sm text-green-600">• Tech Reviews</div>
                </div>
                <Link href="/category/technology" className="inline-flex items-center text-green-700 font-semibold mt-6 hover:text-green-900">
                  Tech Insights →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Preview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Recent Articles</h2>
          <div className="text-center text-gray-600">
            <p className="text-lg mb-4">Articles will appear here once you create content in the admin panel.</p>
            <Link href="/admin/login" className="inline-flex items-center text-purple-600 font-semibold hover:text-purple-800">
              Admin Login →
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-3xl p-12 border-2 border-purple-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Stay Informed</h2>
            <p className="text-lg text-gray-700 mb-8">
              Get the latest articles on freedom, news, and technology delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">LL</span>
                </div>
                <h3 className="ml-3 text-lg font-bold">Liberty Lens</h3>
              </div>
              <p className="text-gray-400">
                Exploring freedom, news, and technology with thoughtful analysis and commentary.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/category/freedom" className="hover:text-purple-400">Freedom</Link></li>
                <li><Link href="/category/news" className="hover:text-blue-400">News</Link></li>
                <li><Link href="/category/technology" className="hover:text-green-400">Technology</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/donate" className="hover:text-purple-400">Donate</Link></li>
                <li><Link href="/about" className="hover:text-purple-400">About</Link></li>
                <li><Link href="/contact" className="hover:text-purple-400">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/privacy" className="hover:text-purple-400">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-purple-400">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Liberty Lens. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
