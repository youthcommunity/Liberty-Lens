import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

// Mock comments data - in a real app, this would come from the database
let mockComments = [
  {
    id: '1',
    content: 'Excellent analysis of the current privacy landscape. The section on legal frameworks particularly resonated with me.',
    postId: '1',
    userId: 'user1',
    parentId: null,
    status: 'APPROVED' as const,
    createdAt: '2024-01-16T15:30:00Z',
    updatedAt: '2024-01-16T15:30:00Z',
    user: {
      id: 'user1',
      name: 'Alex Thompson',
      avatarUrl: null
    },
    replies: [
      {
        id: '2',
        content: 'I agree! The legal gap between technology and privacy law is becoming increasingly problematic.',
        postId: '1',
        userId: 'user2',
        parentId: '1',
        status: 'APPROVED' as const,
        createdAt: '2024-01-16T16:45:00Z',
        updatedAt: '2024-01-16T16:45:00Z',
        user: {
          id: 'user2',
          name: 'Jordan Lee',
          avatarUrl: null
        },
        replies: []
      }
    ]
  },
  {
    id: '3',
    content: 'Great article. I particularly appreciated the practical strategies section. These are actionable steps people can take.',
    postId: '1',
    userId: 'user3',
    parentId: null,
    status: 'APPROVED' as const,
    createdAt: '2024-01-17T11:20:00Z',
    updatedAt: '2024-01-17T11:20:00Z',
    user: {
      id: 'user3',
      name: 'Casey Morgan',
      avatarUrl: null
    },
    replies: []
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const postId = searchParams.get('postId')
    const status = searchParams.get('status') || 'APPROVED'

    let comments = mockComments

    // Filter by post ID
    if (postId) {
      comments = comments.filter(comment => comment.postId === postId)
    }

    // Filter by status
    comments = comments.filter(comment => comment.status === status)

    // Sort by creation date (newest first)
    comments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return NextResponse.json({
      success: true,
      data: comments
    })

  } catch (error) {
    console.error('Comments fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch comments' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { content, postId, userId, parentId } = body

    // Validate required fields
    if (!content || !postId || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create new comment
    const newComment = {
      id: uuidv4(),
      content: content.trim(),
      postId,
      userId,
      parentId: parentId || null,
      status: 'APPROVED' as const, // In a real app, this might be 'PENDING' initially
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      user: {
        id: userId,
        name: 'Anonymous User', // In a real app, this would come from the database
        avatarUrl: null
      },
      replies: []
    }

    // If it's a reply, add it to the parent's replies
    if (parentId) {
      const parentComment = findComment(mockComments, parentId)
      if (parentComment) {
        parentComment.replies.push(newComment)
      } else {
        return NextResponse.json(
          { error: 'Parent comment not found' },
          { status: 404 }
        )
      }
    } else {
      // It's a top-level comment
      mockComments.push(newComment)
    }

    return NextResponse.json({
      success: true,
      data: newComment
    })

  } catch (error) {
    console.error('Comment creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const body = await request.json()
    const { content, status } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Comment ID is required' },
        { status: 400 }
      )
    }

    const comment = findComment(mockComments, id)
    if (!comment) {
      return NextResponse.json(
        { error: 'Comment not found' },
        { status: 404 }
      )
    }

    // Update comment
    if (content !== undefined) {
      comment.content = content.trim()
    }
    if (status !== undefined) {
      comment.status = status
    }
    comment.updatedAt = new Date().toISOString()

    return NextResponse.json({
      success: true,
      data: comment
    })

  } catch (error) {
    console.error('Comment update error:', error)
    return NextResponse.json(
      { error: 'Failed to update comment' },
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
        { error: 'Comment ID is required' },
        { status: 400 }
      )
    }

    const commentIndex = findCommentIndex(mockComments, id)
    if (commentIndex !== -1) {
      mockComments.splice(commentIndex, 1)
    } else {
      // Try to find and remove from replies
      let found = false
      for (const comment of mockComments) {
        const replyIndex = findCommentIndex(comment.replies, id)
        if (replyIndex !== -1) {
          comment.replies.splice(replyIndex, 1)
          found = true
          break
        }
      }

      if (!found) {
        return NextResponse.json(
          { error: 'Comment not found' },
          { status: 404 }
        )
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Comment deleted successfully'
    })

  } catch (error) {
    console.error('Comment deletion error:', error)
    return NextResponse.json(
      { error: 'Failed to delete comment' },
      { status: 500 }
    )
  }
}

// Helper function to find a comment in nested structure
function findComment(comments: any[], id: string): any {
  for (const comment of comments) {
    if (comment.id === id) {
      return comment
    }
    if (comment.replies && comment.replies.length > 0) {
      const found = findComment(comment.replies, id)
      if (found) return found
    }
  }
  return null
}

// Helper function to find comment index in array
function findCommentIndex(comments: any[], id: string): number {
  return comments.findIndex(comment => comment.id === id)
}