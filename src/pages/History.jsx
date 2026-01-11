import { useState, useEffect } from 'react'
import { useVideoStore } from '../store/videoStore'
import VideoCard from '../components/VideoCard'
import { Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function History() {
  const { history, getHistory } = useVideoStore()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    try {
      setLoading(true)
      await getHistory()
    } catch (error) {
      toast.error('Failed to load history')
    } finally {
      setLoading(false)
    }
  }

  const handleClearHistory = async () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      try {
        await api.delete('/history')
        await loadHistory()
        toast.success('History cleared')
      } catch (error) {
        toast.error('Failed to clear history')
      }
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Watch History</h1>
        {history.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors"
          >
            <Trash2 size={20} />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="loading-spinner"></div>
        </div>
      ) : history.length > 0 ? (
        <div className="video-grid">
          {history.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No watch history</p>
        </div>
      )}
    </div>
  )
}
