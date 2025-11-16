'use client'

import { useState, useEffect } from 'react'

interface Ad {
  id: string
  name: string
  imageUrl: string
  redirectUrl: string
  position: 'HEADER' | 'SIDEBAR' | 'FOOTER' | 'INLINE'
}

interface AdvertisementProps {
  position: 'HEADER' | 'SIDEBAR' | 'FOOTER' | 'INLINE'
  className?: string
}

export default function Advertisement({ position, className = '' }: AdvertisementProps) {
  const [ad, setAd] = useState<Ad | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAd()
  }, [position])

  const fetchAd = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/ads?position=${position}&incrementView=true`)
      const result = await response.json()

      if (result.success && result.data && result.data.length > 0) {
        // Get a random ad from the available ads for this position
        const ads = result.data
        const randomAd = ads[Math.floor(Math.random() * ads.length)]
        setAd(randomAd)
      }
    } catch (error) {
      console.error('Error fetching advertisement:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAdClick = async () => {
    if (!ad) return

    try {
      // Record the click
      await fetch('/api/ads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adId: ad.id,
          action: 'click'
        })
      })

      // Redirect to the ad URL
      window.open(ad.redirectUrl, '_blank')
    } catch (error) {
      console.error('Error recording ad click:', error)
      // Still redirect even if tracking fails
      window.open(ad.redirectUrl, '_blank')
    }
  }

  const getPositionStyles = () => {
    const baseStyles = 'block cursor-pointer transition-all duration-300 hover:opacity-90'

    switch (position) {
      case 'HEADER':
        return `${baseStyles} w-full max-h-32 overflow-hidden rounded-lg`
      case 'SIDEBAR':
        return `${baseStyles} w-full max-w-sm overflow-hidden rounded-lg`
      case 'FOOTER':
        return `${baseStyles} w-full max-h-48 overflow-hidden rounded-lg`
      case 'INLINE':
        return `${baseStyles} w-full max-h-64 overflow-hidden rounded-lg`
      default:
        return baseStyles
    }
  }

  if (loading) {
    return (
      <div className={`${getPositionStyles()} ${className} bg-gray-100 animate-pulse`}>
        <div className="h-32 flex items-center justify-center">
          <div className="text-gray-400 text-sm">Loading advertisement...</div>
        </div>
      </div>
    )
  }

  if (!ad) {
    return null // Don't render anything if no ad is available
  }

  return (
    <div className={`${getPositionStyles()} ${className}`}>
      <div className="relative group">
        <img
          src={ad.imageUrl}
          alt={ad.name}
          className="w-full h-full object-cover"
          onClick={handleAdClick}
        />

        {/* Overlay with "Ad" label */}
        <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
          Advertisement
        </div>

        {/* Hover effect */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
          <button
            onClick={handleAdClick}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-gray-900 px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-100"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}