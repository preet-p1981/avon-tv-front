import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import VideoCard from '../components/VideoCard'
import { Edit3, Share2, Mail } from 'lucide-react'

export default function Channel() {
  const { id } = useParams()
  const [channel, setChannel] = useState(null)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('videos')

  useEffect(() => {
    loadChannel()
  }, [id])

  const loadChannel = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/channels/${id}`)
      setChannel(response.data)
      const videosResponse = await api.get(`/channels/${id}/videos`)
      setVideos(videosResponse.data)
    } catch (error) {
      console.error('Failed to load channel:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><div className="loading-spinner"></div></div>
  }

  if (!channel) {
    return <div className="text-center py-12"><p className="text-gray-400">Channel not found</p></div>
  }

  return (
    <div className="w-full">
      {/* Banner */}
      <div className="h-48 bg-gradient-to-r from-purple-600 to-pink-600" />

      {/* Channel Header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-24 pb-8 relative z-10">
          <img
            src={channel.avatar || 'https://via.placeholder.com/120x120'}
            alt={channel.name}
            className="w-40 h-40 rounded-full border-4 border-gray-900 object-cover"
          />

          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{channel.name}</h1>
            <div className="flex items-center space-x-4 text-gray-400">
              <span>{channel.subscribers || 0} subscribers</span>
              <span>•</span>
              <span>{videos.length} videos</span>
            </div>
            <p className="text-gray-300 mt-4 line-clamp-2">{channel.description}</p>
          </div>

          <div className="flex items-center space-x-2">
            <button className="btn-primary flex items-center space-x-2">
              <Share2 size={18} />
              <span>Share</span>
            </button>
            <button className="btn-secondary w-12 h-12 flex items-center justify-center">
              <Mail size={18} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 border-b border-gray-800 mb-8">
          {['videos', 'about'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-2 font-medium transition-colors capitalize ${
                activeTab === tab
                  ? 'border-b-2 border-purple-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'videos' ? (
          <div className="pb-8">
            {videos.length > 0 ? (
              <div className="video-grid">
                {videos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-400">No videos yet</p>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-2xl pb-8">
            <h2 className="text-2xl font-bold mb-4">About</h2>
            <p className="text-gray-300 whitespace-pre-wrap">{channel.description}</p>
            {channel.website && (
              <div className="mt-4">
                <p className="text-sm text-gray-500">Website</p>
                <a href={channel.website} className="text-purple-400 hover:underline">
                  {channel.website}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
