'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { User, Mail, Calendar, Heart, Bookmark, MessageCircle, Settings, LogOut, Eye, BookOpen, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [userStats, setUserStats] = useState({
    postsRead: 0,
    commentsCount: 0,
    likesGiven: 0,
    bookmarksCount: 0,
    joinedDate: '',
  })

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      router.push('/login')
      return
    }

    // Simulate fetching user stats
    setUserStats({
      postsRead: 47,
      commentsCount: 12,
      likesGiven: 89,
      bookmarksCount: 23,
      joinedDate: 'January 2024'
    })
  }, [session, status, router])

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/' })
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-mint-50">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-mint-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-purple-100">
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

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-center mb-6">
                {session.user.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || ''}
                    className="w-24 h-24 rounded-full mx-auto mb-4"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-3xl font-bold">
                      {session.user.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
                <h2 className="text-xl font-bold text-gray-900">{session.user.name}</h2>
                <p className="text-gray-600">{session.user.email}</p>
                <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  {session.user.role}
                </div>
              </div>

              <div className="space-y-1">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 px-4 py-2 text-gray-700 bg-purple-50 rounded-lg"
                >
                  <User className="h-5 w-5" />
                  <span className="font-medium">Profile</span>
                </Link>
                <Link
                  href="/dashboard/bookmarks"
                  className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                >
                  <Bookmark className="h-5 w-5" />
                  <span>Bookmarks</span>
                </Link>
                <Link
                  href="/dashboard/comments"
                  className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Comments</span>
                </Link>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                >
                  <Settings className="h-5 w-5" />
                  <span>Settings</span>
                </Link>
              </div>

              <div className="mt-6 pt-6 border-t">
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-3 w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Welcome Header */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {session.user.name}!
              </h1>
              <p className="text-gray-600">
                Member since {userStats.joinedDate}
              </p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <BookOpen className="h-8 w-8 text-purple-600" />
                  <span className="text-2xl font-bold text-gray-900">{userStats.postsRead}</span>
                </div>
                <p className="text-gray-600 text-sm">Articles Read</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <MessageCircle className="h-8 w-8 text-blue-600" />
                  <span className="text-2xl font-bold text-gray-900">{userStats.commentsCount}</span>
                </div>
                <p className="text-gray-600 text-sm">Comments</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <Heart className="h-8 w-8 text-red-600" />
                  <span className="text-2xl font-bold text-gray-900">{userStats.likesGiven}</span>
                </div>
                <p className="text-gray-600 text-sm">Likes Given</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <Bookmark className="h-8 w-8 text-green-600" />
                  <span className="text-2xl font-bold text-gray-900">{userStats.bookmarksCount}</span>
                </div>
                <p className="text-gray-600 text-sm">Bookmarks</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp className="h-6 w-6" />
                Recent Activity
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <BookOpen className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm">Read article: <span className="font-medium">The Future of Digital Privacy</span></p>
                    <p className="text-gray-500 text-xs">2 hours ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm">Commented on: <span className="font-medium">Understanding Constitutional Rights</span></p>
                    <p className="text-gray-500 text-xs">1 day ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bookmark className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm">Bookmarked: <span className="font-medium">AI Ethics in Modern Society</span></p>
                    <p className="text-gray-500 text-xs">3 days ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm">Liked: <span className="font-medium">The Rise of Citizen Journalism</span></p>
                    <p className="text-gray-500 text-xs">1 week ago</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reading Recommendations */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recommended for You</h2>
              <div className="space-y-4">
                <div className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-purple-700">D</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Digital Rights in the Modern Age</h3>
                    <p className="text-sm text-gray-600 mb-2">Exploring how technology is reshaping our understanding of privacy and freedom.</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>Freedom</span>
                      <span>•</span>
                      <span>5 min read</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-blue-700">T</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Technology and Democracy</h3>
                    <p className="text-sm text-gray-600 mb-2">How emerging technologies are impacting democratic processes worldwide.</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>News</span>
                      <span>•</span>
                      <span>7 min read</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-green-700">C</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Cybersecurity Best Practices</h3>
                    <p className="text-sm text-gray-600 mb-2">Essential security measures everyone should implement in 2024.</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>Technology</span>
                      <span>•</span>
                      <span>6 min read</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}