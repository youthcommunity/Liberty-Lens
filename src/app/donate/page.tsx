'use client'

import { useState } from 'react'
import Link from 'next/link'

interface DonationTier {
  name: string
  amount: number
  description: string
  benefits: string[]
  color: string
}

const donationTiers: DonationTier[] = [
  {
    name: 'Supporter',
    amount: 5,
    description: 'Show your support for independent journalism',
    benefits: [
      'Monthly newsletter',
      'Early access to articles',
      'Supporter badge on comments'
    ],
    color: 'purple'
  },
  {
    name: 'Patron',
    amount: 15,
    description: 'Help us expand our coverage and reach',
    benefits: [
      'All Supporter benefits',
      'Exclusive content',
      'Quarterly Q&A sessions',
      'Patron-only discussions'
    ],
    color: 'blue'
  },
  {
    name: 'Benefactor',
    amount: 50,
    description: 'Make a significant impact on independent media',
    benefits: [
      'All Patron benefits',
      'Annual thank-you gift',
      'Personal consultation',
      'Recognition on site',
      'Direct input on content'
    ],
    color: 'green'
  }
]

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(15)
  const [isMonthly, setIsMonthly] = useState(true)
  const [customAmount, setCustomAmount] = useState('')
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isProcessing, setIsProcessing] = useState(false)

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount)
    setCustomAmount('')
  }

  const handleCustomAmount = (value: string) => {
    setCustomAmount(value)
    setSelectedAmount(0)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    try {
      // This would integrate with Stripe in production
      // For now, we'll simulate the donation process
      await new Promise(resolve => setTimeout(resolve, 2000))

      // In production, redirect to Stripe Checkout
      // const stripe = await getStripe()
      // await stripe.redirectToCheckout({ ... })

      alert('Thank you for your donation! (This is a demo - Stripe integration would be added here)')
    } catch (error) {
      alert('An error occurred. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const finalAmount = customAmount ? parseFloat(customAmount) : selectedAmount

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
            Support <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Independent Journalism</span>
          </h1>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full blur-3xl opacity-30"></div>
            <p className="relative text-xl text-gray-600 leading-relaxed">
              Your support helps us continue providing thoughtful analysis on freedom, news, and technology.
              Every contribution makes a difference in keeping independent journalism alive.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Tiers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Choose Your Support Level</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {donationTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative bg-white rounded-2xl shadow-xl p-8 border-2 ${
                  selectedAmount === tier.amount && !customAmount
                    ? `border-${tier.color}-400 ring-4 ring-${tier.color}-100`
                    : `border-${tier.color}-200 hover:border-${tier.color}-300`
                } transition-all duration-300 cursor-pointer hover:shadow-2xl`}
                onClick={() => handleAmountSelect(tier.amount)}
              >
                {selectedAmount === tier.amount && !customAmount && (
                  <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 bg-${tier.color}-500 text-white px-4 py-1 rounded-full text-sm font-semibold`}>
                    Selected
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    ${tier.amount}
                    <span className="text-lg text-gray-600 font-normal">/{isMonthly ? 'month' : 'one-time'}</span>
                  </div>
                  <p className="text-gray-600">{tier.description}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Benefits:</h4>
                  {tier.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-600 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Custom Amount */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-purple-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Custom Amount</h3>
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">$</span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={customAmount}
                    onChange={(e) => handleCustomAmount(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Enter custom amount"
                  />
                </div>
              </div>
              <span className="text-gray-600">per {isMonthly ? 'month' : 'one-time'}</span>
            </div>
          </div>

          {/* Donation Frequency */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-blue-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Donation Frequency</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setIsMonthly(true)}
                className={`p-4 rounded-lg border-2 font-semibold transition-colors ${
                  isMonthly
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400 text-gray-700'
                }`}
              >
                Monthly Donation
                <span className="block text-sm font-normal text-gray-600 mt-1">
                  Provides ongoing support
                </span>
              </button>
              <button
                onClick={() => setIsMonthly(false)}
                className={`p-4 rounded-lg border-2 font-semibold transition-colors ${
                  !isMonthly
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400 text-gray-700'
                }`}
              >
                One-Time Donation
                <span className="block text-sm font-normal text-gray-600 mt-1">
                  Single contribution
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-purple-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Donation</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Summary */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-200">
                <h3 className="font-semibold text-gray-900 mb-3">Donation Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-semibold text-gray-900">${finalAmount}/{isMonthly ? 'month' : 'one-time'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-semibold text-gray-900">
                      {isMonthly ? 'Monthly Recurring' : 'One-Time'}
                    </span>
                  </div>
                  {customAmount && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tier:</span>
                      <span className="font-semibold text-gray-900">Custom Support</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Donor Information */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Donor Information (Optional)</h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={donorInfo.name}
                      onChange={(e) => setDonorInfo(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={donorInfo.email}
                      onChange={(e) => setDonorInfo(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={donorInfo.message}
                      onChange={(e) => setDonorInfo(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Why you're supporting Liberty Lens (optional)"
                    />
                  </div>
                </div>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={isProcessing || finalAmount <= 0}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-8 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? 'Processing...' : `Donate $${finalAmount}`}
                </button>
              </div>

              <p className="text-sm text-gray-500 text-center">
                Your donation is processed securely through Stripe. You can cancel your monthly subscription at any time.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Impact</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 text-3xl font-bold">📰</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Content</h3>
              <p className="text-gray-600">
                Your support enables us to produce well-researched, thoughtful articles.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-3xl font-bold">🔍</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Independent Analysis</h3>
              <p className="text-gray-600">
                Help us maintain editorial independence and provide unbiased perspectives.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-3xl font-bold">🌍</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Global Reach</h3>
              <p className="text-gray-600">
                Support our mission to inform readers around the world about critical issues.
              </p>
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