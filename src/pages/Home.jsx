import { useState, useEffect } from 'react'
import { useVideoStore } from '../store/videoStore'
import VideoCard from '../components/VideoCard'
import InfiniteScroll from 'react-infinite-scroll-component'

export default function Home() {
  const { videos, getVideos, loading } = useVideoStore()
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState(null)

  const categories = ['All', 'Gaming', 'Music', 'Sports', 'Technology', 'Education']

  useEffect(() => {
    loadVideos()
  }, [selectedCategory])

  const loadVideos = async () => {
    try {
      const result = await getVideos(0, 12, selectedCategory !== 'All' ? selectedCategory : null)
      setPage(1)
      setHasMore(result.totalPages > 1)
    } catch (error) {
      console.error('Failed to load videos:', error)
    }
  }

  const loadMore = async () => {
    try {
      const result = await getVideos(page, 12, selectedCategory !== 'All' ? selectedCategory : null)
      setPage(page + 1)
      setHasMore(!result.last)
    } catch (error) {
      console.error('Failed to load more videos:', error)
    }
  }

  return (
    <div className="w-full">
      {/* Category Filter */}
      <div className="sticky top-16 z-20 bg-gray-900/95 backdrop-blur border-b border-gray-800 px-6 py-3">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat === 'All' ? null : cat)
              }}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors font-medium ${
                (cat === 'All' && !selectedCategory) || cat === selectedCategory
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Videos Grid */}
      {loading && page === 0 ? (
        <div className="flex items-center justify-center min-h-96">
          <div className="loading-spinner"></div>
        </div>
      ) : (
        <InfiniteScroll
          dataLength={videos.length}
          next={loadMore}
          hasMore={hasMore}
          loader={<div className="flex justify-center py-8"><div className="loading-spinner"></div></div>}
        >
          <div className="video-grid">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </InfiniteScroll>
      )}

      {videos.length === 0 && !loading && (
        <div className="flex flex-col items-center justify-center min-h-96">
          <p className="text-gray-400 text-lg">No videos found</p>
        </div>
      )}
    </div>
  )
}
