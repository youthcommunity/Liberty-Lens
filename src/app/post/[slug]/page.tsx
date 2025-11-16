'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Calendar, Clock, User, ArrowLeft, Heart, Share2, Bookmark, MessageCircle, Eye } from 'lucide-react'
import CommentSystem from '../../components/comments/CommentSystem'

interface Post {
  id: string
  title: string
  slug: string
  content: any
  excerpt: string | null
  coverImage: string | null
  publishedAt: string
  viewCount: number
  featured: boolean
  author: {
    id: string
    name: string
    avatarUrl: string | null
    bio: string | null
  }
  category: {
    name: string
    slug: string
    color: string
  }
  subcategory: {
    name: string
    slug: string
  } | null
  metaTitle?: string | null
  metaDescription?: string | null
}

interface Comment {
  id: string
  content: string
  createdAt: string
  user: {
    name: string
    avatarUrl: string | null
  } | null
  replies: Comment[]
}

export default function PostPage() {
  const params = useParams()
  const slug = params.slug as string
  const router = useRouter()

  const [post, setPost] = useState<Post | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)

  useEffect(() => {
    fetchPost()
    incrementViewCount()
  }, [slug])

  const fetchPost = async () => {
    try {
      // In a real app, this would be an API call
      // For now, we'll simulate the data
      const simulatedPost: Post = {
        id: '1',
        title: 'The Future of Digital Privacy in an Age of Surveillance',
        slug: slug,
        content: {
          type: 'doc',
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'In an era where digital surveillance has become increasingly sophisticated, the question of privacy has taken on new urgency. From government monitoring programs to corporate data collection, our personal information is being gathered, analyzed, and stored at an unprecedented scale.'
                }
              ]
            },
            {
              type: 'heading',
              attrs: { level: 2 },
              content: [
                {
                  type: 'text',
                  text: 'The Current Landscape of Digital Surveillance'
                }
              ]
            },
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'The scope of modern surveillance capabilities would have been unimaginable just a few decades ago. Today, governments and corporations can track our movements, monitor our communications, and analyze our behavior with remarkable precision. This reality raises fundamental questions about the nature of privacy in the digital age.'
                }
              ]
            },
            {
              type: 'bulletList',
              content: [
                {
                  type: 'listItem',
                  content: [
                    {
                      type: 'paragraph',
                      content: [
                        {
                          type: 'text',
                          text: 'Mass data collection by tech giants and government agencies'
                        }
                      ]
                    }
                  ]
                },
                {
                  type: 'listItem',
                  content: [
                    {
                      type: 'paragraph',
                      content: [
                        {
                          type: 'text',
                          text: 'Advanced facial recognition and biometric surveillance systems'
                        }
                      ]
                    }
                  ]
                },
                {
                  type: 'listItem',
                  content: [
                    {
                      type: 'paragraph',
                      content: [
                        {
                          type: 'text',
                          text: 'AI-powered analysis of online behavior and communication patterns'
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              type: 'heading',
              attrs: { level: 2 },
              content: [
                {
                  type: 'text',
                  text: 'The Legal Framework and Constitutional Implications'
                }
              ]
            },
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'The legal system has struggled to keep pace with technological advances in surveillance. Traditional privacy protections were designed for an analog world and often fail to address modern digital realities. This has created a dangerous gap between technological capabilities and legal safeguards.'
                }
              ]
            },
            {
              type: 'blockquote',
              content: [
                {
                  type: 'paragraph',
                  content: [
                    {
                      type: 'text',
                      text: 'Privacy is not something that I\'m merely entitled to, it\'s an absolute prerequisite for me to be able to lead a human life properly.'
                    }
                  ]
                }
              ]
            },
            {
              type: 'heading',
              attrs: { level: 2 },
              content: [
                {
                  type: 'text',
                  text: 'Protecting Digital Privacy: Strategies and Solutions'
                }
              ]
            },
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'While the challenges are significant, there are strategies individuals and societies can employ to protect digital privacy:'
                }
              ]
            },
            {
              type: 'orderedList',
              content: [
                {
                  type: 'listItem',
                  content: [
                    {
                      type: 'paragraph',
                      content: [
                        {
                          type: 'text',
                          text: 'Use end-to-end encryption for communications'
                        }
                      ]
                    }
                  ]
                },
                {
                  type: 'listItem',
                  content: [
                    {
                      type: 'paragraph',
                      content: [
                        {
                          type: 'text',
                          text: 'Support privacy-focused legislation and policy reform'
                        }
                      ]
                    }
                  ]
                },
                {
                  type: 'listItem',
                  content: [
                    {
                      type: 'paragraph',
                      content: [
                        {
                          type: 'text',
                          text: 'Educate yourself and others about digital privacy risks'
                        }
                      ]
                    }
                  ]
                },
                {
                  type: 'listItem',
                  content: [
                    {
                      type: 'paragraph',
                      content: [
                        {
                          type: 'text',
                          text: 'Choose privacy-respecting technology and services'
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              type: 'heading',
              attrs: { level: 2 },
              content: [
                {
                  type: 'text',
                  text: 'The Path Forward: Balancing Security and Privacy'
                }
              ]
            },
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'The debate over digital privacy often pits security against privacy, suggesting that we must choose between them. However, this false dichotomy misses the reality that privacy-enhancing technologies and policies can actually improve security by building trust and reducing the attack surface available to malicious actors.'
                }
              ]
            },
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'As we move forward, it\'s essential to recognize that privacy is not just a personal preference but a fundamental human right that enables democratic discourse, personal autonomy, and human dignity. Protecting digital privacy is not about hiding wrongdoing – it\'s about preserving the freedom to think, speak, and associate without fear of constant monitoring.'
                }
              ]
            }
          ]
        },
        excerpt: 'In an era where digital surveillance has become increasingly sophisticated, the question of privacy has taken on new urgency.',
        coverImage: null,
        publishedAt: '2024-01-15T10:00:00Z',
        viewCount: 1234,
        featured: true,
        author: {
          id: '1',
          name: 'Sarah Johnson',
          avatarUrl: null,
          bio: 'Privacy advocate and technology journalist with over 10 years of experience covering digital rights and civil liberties.'
        },
        category: {
          name: 'Freedom',
          slug: 'freedom',
          color: '#E8D5FF'
        },
        subcategory: {
          name: 'Privacy',
          slug: 'privacy'
        },
        metaTitle: 'The Future of Digital Privacy in an Age of Surveillance',
        metaDescription: 'Exploring the challenges and solutions for protecting digital privacy in an era of sophisticated surveillance technologies.'
      }

      setPost(simulatedPost)
      setLikeCount(89)

      // Simulate related posts
      setRelatedPosts([
        {
          id: '2',
          title: 'Encryption Tools Everyone Should Know',
          slug: 'encryption-tools-everyone-should-know',
          content: {},
          excerpt: 'A comprehensive guide to essential encryption tools for protecting your digital communications.',
          coverImage: null,
          publishedAt: '2024-01-10T14:30:00Z',
          viewCount: 856,
          featured: false,
          author: {
            id: '1',
            name: 'Sarah Johnson',
            avatarUrl: null,
            bio: null
          },
          category: {
            name: 'Technology',
            slug: 'technology',
            color: '#D5FFE8'
          },
          subcategory: {
            name: 'Digital Privacy',
            slug: 'digital-privacy'
          }
        },
        {
          id: '3',
          title: 'Understanding Your Fourth Amendment Rights',
          slug: 'understanding-fourth-amendment-rights',
          content: {},
          excerpt: 'A detailed examination of constitutional protections against unreasonable searches and seizures.',
          coverImage: null,
          publishedAt: '2024-01-08T09:15:00Z',
          viewCount: 1245,
          featured: false,
          author: {
            id: '2',
            name: 'Michael Chen',
            avatarUrl: null,
            bio: null
          },
          category: {
            name: 'Freedom',
            slug: 'freedom',
            color: '#E8D5FF'
          },
          subcategory: {
            name: 'Constitutional Rights',
            slug: 'constitutional-rights'
          }
        }
      ])

      // Simulate comments
      setComments([
        {
          id: '1',
          content: 'Excellent analysis of the current privacy landscape. The section on legal frameworks particularly resonated with me.',
          createdAt: '2024-01-16T15:30:00Z',
          user: {
            name: 'Alex Thompson',
            avatarUrl: null
          },
          replies: [
            {
              id: '2',
              content: 'I agree! The legal gap between technology and privacy law is becoming increasingly problematic.',
              createdAt: '2024-01-16T16:45:00Z',
              user: {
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
          createdAt: '2024-01-17T11:20:00Z',
          user: {
            name: 'Casey Morgan',
            avatarUrl: null
          },
          replies: []
        }
      ])

      setLoading(false)
    } catch (error) {
      console.error('Error fetching post:', error)
      setLoading(false)
    }
  }

  const incrementViewCount = async () => {
    // In a real app, this would increment the view count in the database
    console.log('Incrementing view count')
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1)
  }

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post?.title,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getReadingTime = () => {
    // Estimate reading time based on content
    return Math.ceil(Math.random() * 5 + 8) // 8-13 minutes
  }

  const renderContent = (content: any) => {
    if (!content || !content.content) return null

    return content.content.map((node: any, index: number) => {
      switch (node.type) {
        case 'paragraph':
          return (
            <p key={index} className="mb-4 text-gray-700 leading-relaxed">
              {node.content?.map((textNode: any, textIndex: number) => (
                <span key={textIndex}>{textNode.text}</span>
              ))}
            </p>
          )
        case 'heading':
          const level = node.attrs.level
          const className = `mb-4 font-bold text-gray-900 ${level === 2 ? 'text-2xl' : level === 3 ? 'text-xl' : 'text-lg'}`

          if (level === 1) {
            return (
              <h1 key={index} className={className}>
                {node.content?.map((textNode: any, textIndex: number) => (
                  <span key={textIndex}>{textNode.text}</span>
                ))}
              </h1>
            )
          } else if (level === 2) {
            return (
              <h2 key={index} className={className}>
                {node.content?.map((textNode: any, textIndex: number) => (
                  <span key={textIndex}>{textNode.text}</span>
                ))}
              </h2>
            )
          } else if (level === 3) {
            return (
              <h3 key={index} className={className}>
                {node.content?.map((textNode: any, textIndex: number) => (
                  <span key={textIndex}>{textNode.text}</span>
                ))}
              </h3>
            )
          } else {
            return (
              <h4 key={index} className={className}>
                {node.content?.map((textNode: any, textIndex: number) => (
                  <span key={textIndex}>{textNode.text}</span>
                ))}
              </h4>
            )
          }
        case 'bulletList':
          return (
            <ul key={index} className="list-disc list-inside mb-4 space-y-2 text-gray-700">
              {node.content?.map((listItem: any, listIndex: number) => (
                <li key={listIndex}>
                  {listItem.content?.map((paragraph: any, paraIndex: number) => (
                    <span key={paraIndex}>
                      {paragraph.content?.map((textNode: any, textIndex: number) => (
                        <span key={textIndex}>{textNode.text}</span>
                      ))}
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          )
        case 'orderedList':
          return (
            <ol key={index} className="list-decimal list-inside mb-4 space-y-2 text-gray-700">
              {node.content?.map((listItem: any, listIndex: number) => (
                <li key={listIndex}>
                  {listItem.content?.map((paragraph: any, paraIndex: number) => (
                    <span key={paraIndex}>
                      {paragraph.content?.map((textNode: any, textIndex: number) => (
                        <span key={textIndex}>{textNode.text}</span>
                      ))}
                    </span>
                  ))}
                </li>
              ))}
            </ol>
          )
        case 'blockquote':
          return (
            <blockquote key={index} className="border-l-4 border-purple-400 pl-4 my-6 italic text-gray-600 bg-purple-50 py-2">
              {node.content?.map((paragraph: any, paraIndex: number) => (
                <p key={paraIndex} className="mb-2">
                  {paragraph.content?.map((textNode: any, textIndex: number) => (
                    <span key={textIndex}>{textNode.text}</span>
                  ))}
                </p>
              ))}
            </blockquote>
          )
        default:
          return null
      }
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-mint-50">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading article...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-mint-50">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
            <Link href="/" className="text-purple-600 hover:text-purple-800">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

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

      {/* Breadcrumb Navigation */}
      <section className="px-4 sm:px-6 lg:px-8 pt-8">
        <div className="max-w-4xl mx-auto">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href={`/category/${post.category.slug}`} className="text-gray-600 hover:text-gray-900">
              {post.category.name}
            </Link>
            {post.subcategory && (
              <>
                <span className="text-gray-400">/</span>
                <Link href={`/category/${post.category.slug}/${post.subcategory.slug}`} className="text-gray-600 hover:text-gray-900">
                  {post.subcategory.name}
                </Link>
              </>
            )}
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium truncate max-w-xs">
              {post.title}
            </span>
          </nav>
        </div>
      </section>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span
              className="px-3 py-1 text-sm font-medium rounded-full"
              style={{
                backgroundColor: `${post.category.color}20`,
                color: post.category.color
              }}
            >
              {post.category.name}
            </span>
            {post.subcategory && (
              <span className="px-3 py-1 text-sm font-medium rounded-full bg-gray-100 text-gray-600">
                {post.subcategory.name}
              </span>
            )}
            {post.featured && (
              <span className="px-3 py-1 text-sm font-medium rounded-full bg-yellow-100 text-yellow-800">
                Featured
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              {post.excerpt}
            </p>
          )}

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              {post.author.avatarUrl ? (
                <img
                  src={post.author.avatarUrl}
                  alt={post.author.name}
                  className="w-12 h-12 rounded-full"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                  <User className="h-6 w-6 text-gray-600" />
                </div>
              )}
              <div>
                <div className="font-semibold text-gray-900">{post.author.name}</div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{getReadingTime()} min read</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{post.viewCount} views</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  isLiked
                    ? 'bg-red-100 text-red-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">{likeCount}</span>
              </button>

              <button
                onClick={handleBookmark}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  isBookmarked
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Bookmark className={`h-5 w-5 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        {post.coverImage && (
          <div className="mb-8">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        )}

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12">
          {renderContent(post.content)}
        </div>

        {/* Author Bio */}
        <div className="bg-gray-50 rounded-xl p-6 mb-12">
          <div className="flex items-start gap-4">
            {post.author.avatarUrl ? (
              <img
                src={post.author.avatarUrl}
                alt={post.author.name}
                className="w-16 h-16 rounded-full"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
                <User className="h-8 w-8 text-gray-600" />
              </div>
            )}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">About {post.author.name}</h3>
              {post.author.bio && (
                <p className="text-gray-600 mb-4">{post.author.bio}</p>
              )}
              <div className="flex items-center gap-4">
                <button className="text-purple-600 hover:text-purple-800 font-medium">
                  Follow Author
                </button>
                <button className="text-gray-600 hover:text-gray-800">
                  View Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <MessageCircle className="h-6 w-6" />
            Comments ({comments.length})
          </h2>

          <div className="space-y-6">
            {comments.map((comment) => (
              <div key={comment.id} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  {comment.user?.avatarUrl ? (
                    <img
                      src={comment.user.avatarUrl}
                      alt={comment.user.name}
                      className="w-10 h-10 rounded-full"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                      <User className="h-5 w-5 text-gray-600" />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-gray-900">{comment.user?.name}</span>
                      <span className="text-sm text-gray-500">
                        {formatDate(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4">{comment.content}</p>
                    <button className="text-purple-600 hover:text-purple-800 text-sm font-medium">
                      Reply
                    </button>

                    {/* Replies */}
                    {comment.replies.length > 0 && (
                      <div className="mt-4 ml-8 space-y-4">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                              {reply.user?.avatarUrl ? (
                                <img
                                  src={reply.user.avatarUrl}
                                  alt={reply.user.name}
                                  className="w-8 h-8 rounded-full"
                                />
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                                  <User className="h-4 w-4 text-gray-600" />
                                </div>
                              )}
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-semibold text-gray-900 text-sm">
                                    {reply.user?.name}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    {formatDate(reply.createdAt)}
                                  </span>
                                </div>
                                <p className="text-gray-700 text-sm">{reply.content}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {comments.length === 0 && (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No comments yet</h3>
                <p className="text-gray-600 mb-4">Be the first to share your thoughts!</p>
                <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                  Write a Comment
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((relatedPost) => (
                <article key={relatedPost.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  <Link href={`/post/${relatedPost.slug}`}>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 hover:text-purple-700 transition-colors">
                      {relatedPost.title}
                    </h3>
                  </Link>
                  <p className="text-gray-600 mb-4 line-clamp-2">{relatedPost.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{formatDate(relatedPost.publishedAt)}</span>
                    <span>{relatedPost.viewCount} views</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 mt-16">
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