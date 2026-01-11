import { Link } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import { Play } from 'lucide-react'

export default function VideoCard({ video }) {
  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
    return views
  }

  return (
    <Link to={`/video/${video.id}`}>
      <div className="card-hover rounded-lg overflow-hidden bg-gray-800">
        {/* Thumbnail */}
        <div className="relative w-full pb-[56.25%] bg-black overflow-hidden group">
          <img
            src={video.thumbnail || 'https://via.placeholder.com/320x180?text=Video'}
            alt={video.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Play className="w-12 h-12 text-white fill-white" />
          </div>
          <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-semibold">
            {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}
          </div>
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="font-semibold line-clamp-2 text-white hover:text-gray-300 transition-colors">
            {video.title}
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            {video.channel?.name || 'Unknown Channel'}
          </p>
          <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
            <span>{formatViews(video.views || 0)} views</span>
            <span>{formatDistanceToNow(new Date(video.createdAt), { addSuffix: true })}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
