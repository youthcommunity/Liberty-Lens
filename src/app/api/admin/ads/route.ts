import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

type Advertisement = {
  id: string
  name: string
  imageUrl: string
  redirectUrl: string
  position: 'HEADER' | 'SIDEBAR' | 'FOOTER' | 'INLINE'
  isActive: boolean
  startDate: string
  endDate: string | null
  clickCount: number
  viewCount: number
  createdAt: string
}

// Mock ads data - in a real app, this would come from the database
let mockAds: Advertisement[] = [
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
    const active = searchParams.get('active')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    let ads = [...mockAds]

    // Filter by position
    if (position) {
      ads = ads.filter(ad => ad.position === position)
    }

    // Filter by active status
    if (active !== null) {
      const isActive = active === 'true'
      const now = new Date()
      ads = ads.filter(ad => {
        if (active === 'true') {
          return ad.isActive && new Date(ad.startDate) <= now && (!ad.endDate || new Date(ad.endDate) >= now)
        } else {
          return !ad.isActive || new Date(ad.startDate) > now || (ad.endDate && new Date(ad.endDate) < now)
        }
      })
    }

    // Sort by creation date (newest first)
    ads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    // Apply pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedAds = ads.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: paginatedAds,
      pagination: {
        page,
        limit,
        total: ads.length,
        pages: Math.ceil(ads.length / limit)
      }
    })

  } catch (error) {
    console.error('Ads fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch advertisements' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      imageUrl,
      redirectUrl,
      position,
      isActive = true,
      startDate,
      endDate
    } = body

    // Validate required fields
    if (!name || !imageUrl || !redirectUrl || !position || !startDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate position
    const validPositions = ['HEADER', 'SIDEBAR', 'FOOTER', 'INLINE']
    if (!validPositions.includes(position)) {
      return NextResponse.json(
        { error: 'Invalid position' },
        { status: 400 }
      )
    }

    // Create new advertisement
    const newAd = {
      id: uuidv4(),
      name: name.trim(),
      imageUrl: imageUrl.trim(),
      redirectUrl: redirectUrl.trim(),
      position: position as 'HEADER' | 'SIDEBAR' | 'FOOTER' | 'INLINE',
      isActive: Boolean(isActive),
      startDate: new Date(startDate).toISOString(),
      endDate: endDate ? new Date(endDate).toISOString() : null,
      clickCount: 0,
      viewCount: 0,
      createdAt: new Date().toISOString()
    }

    mockAds.push(newAd)

    return NextResponse.json({
      success: true,
      data: newAd
    })

  } catch (error) {
    console.error('Ad creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create advertisement' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const body = await request.json()

    if (!id) {
      return NextResponse.json(
        { error: 'Advertisement ID is required' },
        { status: 400 }
      )
    }

    const adIndex = mockAds.findIndex(ad => ad.id === id)
    if (adIndex === -1) {
      return NextResponse.json(
        { error: 'Advertisement not found' },
        { status: 404 }
      )
    }

    // Update advertisement
    const updatedAd = {
      ...mockAds[adIndex],
      ...body,
      updatedAt: new Date().toISOString()
    }

    mockAds[adIndex] = updatedAd

    return NextResponse.json({
      success: true,
      data: updatedAd
    })

  } catch (error) {
    console.error('Ad update error:', error)
    return NextResponse.json(
      { error: 'Failed to update advertisement' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Advertisement ID is required' },
        { status: 400 }
      )
    }

    const adIndex = mockAds.findIndex(ad => ad.id === id)
    if (adIndex === -1) {
      return NextResponse.json(
        { error: 'Advertisement not found' },
        { status: 404 }
      )
    }

    mockAds.splice(adIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'Advertisement deleted successfully'
    })

  } catch (error) {
    console.error('Ad deletion error:', error)
    return NextResponse.json(
      { error: 'Failed to delete advertisement' },
      { status: 500 }
    )
  }
}