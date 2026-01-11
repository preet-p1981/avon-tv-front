import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useVideoStore } from '../store/videoStore'
import VideoPlayer from '../components/VideoPlayer'
import { ThumbsUp, ThumbsDown, Share2, Flag } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function Video() {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuthStore()
  const { video, getVideoById, addToHistory, likeVideo, dislikeVideo, getComments, addComment, comments, loading } = useVideoStore()
  const [subscribed, setSubscribed] = useState(false)
  const [liked, setLiked] = useState(false)
  const [disliked, setDisliked] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [commentPage, setCommentPage] = useState(0)
  const [totalComments, setTotalComments] = useState(0)

  useEffect(() => {
    if (id) {
      loadVideo()
    }
  }, [id])

  const loadVideo = async () => {
    try {
      await getVideoById(id)
      await addToHistory(id)
      await loadComments()
    } catch (error) {
      toast.error('Failed to load video')
    }
  }

  const loadComments = async () => {
    try {
      const result = await getComments(id, commentPage)
      setTotalComments(result.totalElements)
    } catch (error) {
      console.error('Failed to load comments:', error)
    }
  }

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to like videos')
      return
    }
    try {
      await likeVideo(id)
      setLiked(!liked)
      if (disliked) setDisliked(false)
    } catch (error) {
      toast.error('Failed to like video')
    }
  }

  const handleDislike = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to dislike videos')
      return
    }
    try {
      await dislikeVideo(id)
      setDisliked(!disliked)
      if (liked) setLiked(false)
    } catch (error) {
      toast.error('Failed to dislike video')
    }
  }

  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.error('Please login to comment')
      return
    }
    if (!commentText.trim()) {
      toast.error('Please enter a comment')
      return
    }
    try {
      await addComment(id, commentText)
      setCommentText('')
      await loadComments()
      toast.success('Comment posted successfully')
    } catch (error) {
      toast.error('Failed to post comment')
    }
  }

  const handleSubscribe = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to subscribe')
      return
    }
    try {
      await api.post(`/subscriptions/${video.channel.id}`)
      setSubscribed(!subscribed)
      toast.success(subscribed ? 'Unsubscribed' : 'Subscribed')
    } catch (error) {
      toast.error('Failed to update subscription')
    }
  }

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><div className="loading-spinner"></div></div>
  }

  if (!video) {
    return <div className="text-center py-12"><p className="text-gray-400">Video not found</p></div>
  }

  return (
    <div className="w-full bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Video Player */}
        <VideoPlayer videoUrl={video.url} poster={video.thumbnail} />

        {/* Video Info */}
        <div className="mt-6">
          <h1 className="text-3xl font-bold mb-4">{video.title}</h1>

          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
            {/* Channel Info */}
            <div className="flex items-center space-x-4">
              <img
                src={video.channel?.avatar || 'https://via.placeholder.com/48x48'}
                alt={video.channel?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-white">{video.channel?.name}</p>
                <p className="text-sm text-gray-400">{video.channel?.subscribers || 0} subscribers</p>
              </div>
              <button
                onClick={handleSubscribe}
                className={`ml-4 px-4 py-2 rounded-lg font-medium transition-colors ${
                  subscribed
                    ? 'bg-gray-700 text-white hover:bg-gray-600'
                    : 'btn-primary'
                }`}
              >
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  liked
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <ThumbsUp size={18} />
                <span>{video.likes || 0}</span>
              </button>

              <button
                onClick={handleDislike}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  disliked
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <ThumbsDown size={18} />
              </button>

              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
                <Share2 size={18} />
                <span>Share</span>
              </button>

              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
                <Flag size={18} />
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="bg-gray-800 rounded-lg p-4 mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">
                {video.views || 0} views • {new Date(video.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-gray-300 whitespace-pre-wrap line-clamp-3">{video.description}</p>
          </div>

          {/* Comments Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">{totalComments} Comments</h2>

            {/* Comment Form */}
            {isAuthenticated && (
              <form onSubmit={handleCommentSubmit} className="mb-8">
                <div className="flex space-x-4">
                  <img
                    src={user?.avatar || 'https://via.placeholder.com/40x40'}
                    alt={user?.username}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Add a comment..."
                      className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-purple-600 focus:outline-none resize-none"
                      rows="3"
                    />
                    <div className="flex justify-end space-x-2 mt-2">
                      <button
                        type="button"
                        onClick={() => setCommentText('')}
                        className="btn-secondary"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn-primary">
                        Comment
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex space-x-4 bg-gray-800 p-4 rounded-lg">
                  <img
                    src={comment.user?.avatar || 'https://via.placeholder.com/40x40'}
                    alt={comment.user?.username}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <p className="font-semibold text-white">{comment.user?.username}</p>
                      <p className="text-xs text-gray-500">{new Date(comment.createdAt).toLocaleDateString()}</p>
                    </div>
                    <p className="text-gray-300 mt-1">{comment.content}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-400">
                      <button className="hover:text-purple-400 transition-colors">👍 {comment.likes || 0}</button>
                      <button className="hover:text-purple-400 transition-colors">Reply</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
