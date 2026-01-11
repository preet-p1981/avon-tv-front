import { useState, useEffect } from 'react'
import { useVideoStore } from '../store/videoStore'
import VideoCard from '../components/VideoCard'

export default function Trending() {
  const { trendingVideos, getTrendingVideos, loading } = useVideoStore()

  useEffect(() => {
    getTrendingVideos()
  }, [])

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">Trending Now</h1>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="loading-spinner"></div>
        </div>
      ) : trendingVideos.length > 0 ? (
        <div className="video-grid">
          {trendingVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No trending videos</p>
        </div>
      )}
    </div>
  )
}
