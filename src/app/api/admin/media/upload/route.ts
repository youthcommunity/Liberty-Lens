import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size exceeds 10MB limit' },
        { status: 400 }
      )
    }

    // Validate file type
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'video/mp4',
      'video/webm',
      'audio/mpeg',
      'audio/wav',
      'audio/ogg',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'File type not allowed' },
        { status: 400 }
      )
    }

    // Create uploads directory if it doesn't exist
    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true })
    }

    // Create year/month subdirectories for organization
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const dateDir = join(uploadsDir, String(year), month)

    if (!existsSync(dateDir)) {
      await mkdir(dateDir, { recursive: true })
    }

    // Generate unique filename
    const fileId = uuidv4()
    const extension = file.name.split('.').pop()
    const filename = `${fileId}.${extension}`
    const filepath = join(dateDir, filename)

    // Convert file to buffer and save
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(filepath, buffer)

    // Create file URL
    const fileUrl = `/uploads/${year}/${month}/${filename}`

    // Save file metadata to database (in a real app, this would use Prisma)
    const mediaFile = {
      id: fileId,
      filename: filename,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      url: fileUrl,
      altText: null,
      createdAt: new Date().toISOString()
    }

    // For now, we'll just return the file data
    // In a real implementation, you would save this to your database
    console.log('File saved:', mediaFile)

    return NextResponse.json({
      success: true,
      data: mediaFile
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Failed to upload file' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    // In a real implementation, this would fetch files from the database
    // For now, we'll return an empty array
    return NextResponse.json({
      success: true,
      data: []
    })
  } catch (error) {
    console.error('Fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch files' },
      { status: 500 }
    )
  }
}