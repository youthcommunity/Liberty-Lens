'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Eye, MousePointer, Edit, Trash2, Calendar, ExternalLink, Power, PowerOff } from 'lucide-react'

interface Advertisement {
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

export default function AdManagement() {
  const [ads, setAds] = useState<Advertisement[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [filterPosition, setFilterPosition] = useState('all')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingAd, setEditingAd] = useState<Advertisement | null>(null)

  useEffect(() => {
    fetchAds()
  }, [currentPage, filterPosition, filterStatus])

  const fetchAds = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
        ...(filterPosition !== 'all' && { position: filterPosition }),
        ...(filterStatus !== 'all' && { active: filterStatus === 'active' ? 'true' : 'false' })
      })

      const response = await fetch(`/api/admin/ads?${params}`)
      const result = await response.json()

      if (result.success) {
        setAds(result.data)
        setTotalPages(result.pagination.pages)
      }
    } catch (error) {
      console.error('Error fetching ads:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteAd = async (adId: string) => {
    if (!confirm('Are you sure you want to delete this advertisement?')) return

    try {
      const response = await fetch(`/api/admin/ads?id=${adId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setAds(prev => prev.filter(ad => ad.id !== adId))
      }
    } catch (error) {
      console.error('Error deleting ad:', error)
    }
  }

  const handleToggleStatus = async (ad: Advertisement) => {
    try {
      const response = await fetch(`/api/admin/ads?id=${ad.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !ad.isActive })
      })

      if (response.ok) {
        setAds(prev => prev.map(a => a.id === ad.id ? { ...a, isActive: !a.isActive } : a))
      }
    } catch (error) {
      console.error('Error toggling ad status:', error)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getPositionColor = (position: string) => {
    const colors = {
      HEADER: 'bg-purple-100 text-purple-800',
      SIDEBAR: 'bg-blue-100 text-blue-800',
      FOOTER: 'bg-green-100 text-green-800',
      INLINE: 'bg-yellow-100 text-yellow-800'
    }
    return colors[position as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const isCurrentlyActive = (ad: Advertisement) => {
    const now = new Date()
    const startDate = new Date(ad.startDate)
    const endDate = ad.endDate ? new Date(ad.endDate) : null

    return ad.isActive && startDate <= now && (!endDate || endDate >= now)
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
                <Link href="/admin" className="text-xl font-bold text-gray-900">Liberty Lens Admin</Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-800">
                View Site
              </Link>
              <Link href="/admin" className="text-purple-600 hover:text-purple-800">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Advertisement Management</h1>
            <p className="text-gray-600">Manage ads across different positions on your site</p>
          </div>
          <button
            onClick={() => setShowCreateForm(true)}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Create Ad
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
              <select
                value={filterPosition}
                onChange={(e) => setFilterPosition(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">All Positions</option>
                <option value="HEADER">Header</option>
                <option value="SIDEBAR">Sidebar</option>
                <option value="FOOTER">Footer</option>
                <option value="INLINE">Inline</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">All Ads</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Ads List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading advertisements...</p>
              </div>
            </div>
          ) : ads.length === 0 ? (
            <div className="text-center py-16">
              <ExternalLink className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No advertisements found</h3>
              <p className="text-gray-600 mb-4">
                {filterPosition !== 'all' || filterStatus !== 'all'
                  ? 'Try adjusting your filters'
                  : 'Create your first advertisement to get started'
                }
              </p>
              {filterPosition === 'all' && filterStatus === 'all' && (
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Create Advertisement
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Advertisement
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Position
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Schedule
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Performance
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {ads.map((ad) => (
                    <tr key={ad.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-12 w-20 bg-gray-100 rounded-lg overflow-hidden mr-4">
                            <img
                              src={ad.imageUrl}
                              alt={ad.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{ad.name}</div>
                            <div className="text-sm text-gray-500 truncate max-w-xs">
                              {ad.redirectUrl}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPositionColor(ad.position)}`}>
                          {ad.position}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full mr-2 ${
                            isCurrentlyActive(ad) ? 'bg-green-400' : 'bg-gray-400'
                          }`}></div>
                          <span className="text-sm text-gray-900">
                            {isCurrentlyActive(ad) ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {formatDate(ad.startDate)}
                        </div>
                        {ad.endDate && (
                          <div className="text-sm text-gray-500">
                            to {formatDate(ad.endDate)}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{ad.viewCount.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MousePointer className="h-4 w-4" />
                            <span>{ad.clickCount.toLocaleString()}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleToggleStatus(ad)}
                            className={`p-1 rounded-lg hover:bg-gray-100 ${
                              ad.isActive ? 'text-green-600' : 'text-gray-400'
                            }`}
                            title={ad.isActive ? 'Deactivate' : 'Activate'}
                          >
                            {ad.isActive ? <PowerOff className="h-4 w-4" /> : <Power className="h-4 w-4" />}
                          </button>
                          <button
                            onClick={() => setEditingAd(ad)}
                            className="p-1 text-blue-600 hover:text-blue-800 hover:bg-gray-100 rounded-lg"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteAd(ad.id)}
                            className="p-1 text-red-600 hover:text-red-800 hover:bg-gray-100 rounded-lg"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex justify-center">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>

                  {[...Array(totalPages)].map((_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 rounded-lg ${
                        currentPage === page
                          ? 'bg-purple-600 text-white'
                          : 'border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}