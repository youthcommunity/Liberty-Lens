import { NextRequest, NextResponse } from 'next/server'

// Mock media data - in a real app, this would come from the database
const mockMediaFiles = [
  {
    id: '1',
    filename: 'blog-hero-1.jpg',
    originalName: 'Blog Hero Image.jpg',
    mimeType: 'image/jpeg',
    size: 245760,
    url: '/uploads/2024/01/blog-hero-1.jpg',
    altText: 'Liberty Lens blog hero image',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    filename: 'author-avatar.png',
    originalName: 'author-avatar.png',
    mimeType: 'image/png',
    size: 15360,
    url: '/uploads/2024/01/author-avatar.png',
    altText: 'Author avatar',
    createdAt: '2024-01-14T15:45:00Z'
  },
  {
    id: '3',
    filename: 'tech-podcast.mp3',
    originalName: 'Tech Podcast Episode 1.mp3',
    mimeType: 'audio/mpeg',
    size: 5242880,
    url: '/uploads/2024/01/tech-podcast.mp3',
    altText: 'Tech podcast episode 1',
    createdAt: '2024-01-13T09:20:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const type = searchParams.get('type')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    let filteredFiles = mockMediaFiles

    // Apply search filter
    if (search) {
      const searchTerm = search.toLowerCase()
      filteredFiles = filteredFiles.filter(file =>
        file.originalName.toLowerCase().includes(searchTerm) ||
        file.altText?.toLowerCase().includes(searchTerm)
      )
    }

    // Apply type filter
    if (type) {
      filteredFiles = filteredFiles.filter(file =>
        file.mimeType.startsWith(type)
      )
    }

    // Apply pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedFiles = filteredFiles.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: paginatedFiles,
      pagination: {
        page,
        limit,
        total: filteredFiles.length,
        pages: Math.ceil(filteredFiles.length / limit)
      }
    })

  } catch (error) {
    console.error('Media fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch media files' },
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
        { error: 'File ID is required' },
        { status: 400 }
      )
    }

    // In a real implementation, you would:
    // 1. Delete the file from storage
    // 2. Remove the database record
    // 3. Handle any errors

    console.log(`Deleting file with ID: ${id}`)

    return NextResponse.json({
      success: true,
      message: 'File deleted successfully'
    })

  } catch (error) {
    console.error('Media delete error:', error)
    return NextResponse.json(
      { error: 'Failed to delete file' },
      { status: 500 }
    )
  }
}