import { NextRequest, NextResponse } from 'next/server'

// Mock ads data - in a real app, this would come from the database
const mockAds = [
  {
    id: '1',
    name: 'Liberty Tech Sponsor',
    imageUrl: '/uploads/ads/liberty-tech-banner.jpg',
    redirectUrl: 'https://libertytech.example.com',
    position: 'HEADER' as const,
    isActive: true,
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    clickCount: 245,
    viewCount: 12543,
    createdAt: '2024-01-01T10:00:00Z'
  },
  {
    id: '2',
    name: 'Privacy Tools Banner',
    imageUrl: '/uploads/ads/privacy-tools-sidebar.jpg',
    redirectUrl: 'https://privacytools.example.com',
    position: 'SIDEBAR' as const,
    isActive: true,
    startDate: '2024-01-15T00:00:00Z',
    endDate: '2024-03-15T23:59:59Z',
    clickCount: 89,
    viewCount: 4567,
    createdAt: '2024-01-15T14:30:00Z'
  },
  {
    id: '3',
    name: 'Foundation Support',
    imageUrl: '/uploads/ads/foundation-footer.jpg',
    redirectUrl: 'https://freedomfoundation.example.com',
    position: 'FOOTER' as const,
    isActive: false,
    startDate: '2024-02-01T00:00:00Z',
    endDate: '2024-02-28T23:59:59Z',
    clickCount: 34,
    viewCount: 2109,
    createdAt: '2024-01-20T09:15:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const position = searchParams.get('position')
    const incrementView = searchParams.get('incrementView') === 'true'
    const adId = searchParams.get('adId')

    const now = new Date()

    // If specific ad ID is requested, increment view count and return that ad
    if (adId) {
      const ad = mockAds.find(a => a.id === adId)
      if (ad && incrementView) {
        ad.viewCount += 1
        // In a real app, you would save this to the database
      }
      return NextResponse.json({
        success: true,
        data: ad || null
      })
    }

    // Filter active ads
    let activeAds = mockAds.filter(ad => {
      return ad.isActive &&
             new Date(ad.startDate) <= now &&
             (!ad.endDate || new Date(ad.endDate) >= now)
    })

    // Filter by position if specified
    if (position) {
      activeAds = activeAds.filter(ad => ad.position === position)
    }

    // For public API, we only return basic info and increment view counts
    const publicAds = activeAds.map(ad => {
      if (incrementView) {
        ad.viewCount += 1
        // In a real app, you would save this to the database
      }

      return {
        id: ad.id,
        name: ad.name,
        imageUrl: ad.imageUrl,
        redirectUrl: ad.redirectUrl,
        position: ad.position
      }
    })

    return NextResponse.json({
      success: true,
      data: publicAds
    })

  } catch (error) {
    console.error('Public ads fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch advertisements' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { adId, action } = body

    if (action === 'click' && adId) {
      // Increment click count for the ad
      const ad = mockAds.find(a => a.id === adId)
      if (ad) {
        ad.clickCount += 1
        // In a real app, you would save this to the database

        return NextResponse.json({
          success: true,
          message: 'Click recorded successfully',
          redirectUrl: ad.redirectUrl
        })
      }
    }

    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Ad interaction error:', error)
    return NextResponse.json(
      { error: 'Failed to record interaction' },
      { status: 500 }
    )
  }
}