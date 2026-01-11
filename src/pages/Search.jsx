import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useVideoStore } from '../store/videoStore'
import VideoCard from '../components/VideoCard'
import api from '../services/api'

export default function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    sortBy: 'relevance',
    uploadedWithin: 'all',
    duration: 'all'
  })

  useEffect(() => {
    if (query) {
      searchVideos()
    }
  }, [query, filters])

  const searchVideos = async () => {
    try {
      setLoading(true)
      const response = await api.get('/videos/search', {
        params: {
          q: query,
          sortBy: filters.sortBy,
          uploadedWithin: filters.uploadedWithin,
          duration: filters.duration
        }
      })
      setResults(response.data)
    } catch (error) {
      console.error('Search failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full p-6">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="text-sm font-medium text-gray-300 block mb-2">Sort By</label>
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
            className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-purple-600 transition-colors"
          >
            <option value="relevance">Relevance</option>
            <option value="views">Most Viewed</option>
            <option value="date">Upload Date</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-300 block mb-2">Upload Date</label>
          <select
            value={filters.uploadedWithin}
            onChange={(e) => setFilters({ ...filters, uploadedWithin: e.target.value })}
            className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-purple-600 transition-colors"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-300 block mb-2">Duration</label>
          <select
            value={filters.duration}
            onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
            className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-purple-600 transition-colors"
          >
            <option value="all">All Lengths</option>
            <option value="short">Under 4 minutes</option>
            <option value="medium">4-20 minutes</option>
            <option value="long">Over 20 minutes</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <h2 className="text-2xl font-bold mb-6">
        Search results for "<span className="gradient-text">{query}</span>"
      </h2>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="loading-spinner"></div>
        </div>
      ) : results.length > 0 ? (
        <div className="video-grid">
          {results.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-96">
          <p className="text-gray-400 text-lg">No results found for "{query}"</p>
        </div>
      )}
    </div>
  )
}
