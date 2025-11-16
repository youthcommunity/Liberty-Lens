import Link from 'next/link'

export default function AboutPage() {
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
                <Link href="/" className="text-xl font-bold text-gray-900">Liberty Lens</Link>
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
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Liberty Lens</span>
          </h1>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full blur-3xl opacity-30"></div>
            <p className="relative text-xl text-gray-600 leading-relaxed">
              Your trusted source for thoughtful analysis on freedom, current events, and technological developments that shape our world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-2 border-purple-100">
            <div className="flex items-center mb-6">
              <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center mr-4">
                <span className="text-purple-600 font-bold text-xl">🎯</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              At Liberty Lens, we believe in the power of informed discourse and critical thinking. Our mission is to provide
              insightful commentary on the most pressing issues facing our society today, with a focus on protecting individual
              liberties, understanding complex current events, and navigating the rapidly evolving technological landscape.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We strive to be a beacon of rational analysis in an age of information overload, helping our readers make sense
              of the world through carefully researched articles, thoughtful perspectives, and commitment to intellectual honesty.
            </p>
          </div>
        </div>
      </section>

      {/* What We Cover */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What We Cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Freedom */}
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-purple-600 text-3xl font-bold">F</span>
              </div>
              <h3 className="text-2xl font-bold text-purple-900 mb-4">Freedom</h3>
              <p className="text-purple-700 leading-relaxed">
                In-depth analysis of constitutional rights, civil liberties, privacy concerns, and the ongoing struggle
                to maintain individual freedom in an increasingly complex world.
              </p>
            </div>

            {/* News */}
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-blue-600 text-3xl font-bold">N</span>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">News</h3>
              <p className="text-blue-700 leading-relaxed">
                Comprehensive coverage of current events, political developments, and breaking news with context
                and analysis that goes beyond the headlines to explain what really matters.
              </p>
            </div>

            {/* Technology */}
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-green-600 text-3xl font-bold">T</span>
              </div>
              <h3 className="text-2xl font-bold text-green-900 mb-4">Technology</h3>
              <p className="text-green-700 leading-relaxed">
                Expert insights on technological innovations, digital privacy concerns, AI developments, and how
                emerging technologies are reshaping our society and personal freedoms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Values</h2>

          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6 border-l-4 border-purple-400">
              <h3 className="text-xl font-bold text-purple-900 mb-2">Intellectual Honesty</h3>
              <p className="text-purple-700">
                We commit to presenting information honestly, acknowledging complexity, and being transparent about our sources and reasoning.
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border-l-4 border-blue-400">
              <h3 className="text-xl font-bold text-blue-900 mb-2">Critical Thinking</h3>
              <p className="text-blue-700">
                We encourage our readers to think critically, question assumptions, and develop well-reasoned perspectives on important issues.
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6 border-l-4 border-green-400">
              <h3 className="text-xl font-bold text-green-900 mb-2">Respectful Discourse</h3>
              <p className="text-green-700">
                We foster an environment where diverse viewpoints can be expressed respectfully, promoting understanding rather than division.
              </p>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6 border-l-4 border-yellow-400">
              <h3 className="text-xl font-bold text-yellow-900 mb-2">Independence</h3>
              <p className="text-yellow-700">
                We maintain editorial independence, free from corporate or political influence, ensuring our analysis serves our readers' interests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-3xl p-12 border-2 border-purple-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Join Our Community</h2>
            <p className="text-lg text-gray-700 mb-8">
              Stay informed with our latest articles and join thousands of readers who trust Liberty Lens for thoughtful analysis on the issues that matter most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/category/freedom" className="bg-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors">
                Explore Articles
              </Link>
              <Link href="/donate" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
                Support Our Work
              </Link>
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