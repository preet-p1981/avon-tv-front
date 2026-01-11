import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useVideoStore } from '../store/videoStore'
import { Upload as UploadIcon, X } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Upload() {
  const navigate = useNavigate()
  const { uploadVideo, loading } = useVideoStore()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Technology',
    videoFile: null,
    thumbnail: null,
    isPublic: true
  })
  const [progress, setProgress] = useState(0)
  const [preview, setPreview] = useState(null)

  const handleFileChange = (e, type) => {
    const file = e.target.files[0]
    if (file) {
      if (type === 'video' && file.size > 5 * 1024 * 1024 * 1024) {
        toast.error('Video file must be less than 5GB')
        return
      }
      if (type === 'thumbnail' && file.size > 5 * 1024 * 1024) {
        toast.error('Thumbnail must be less than 5MB')
        return
      }
      setFormData({ ...formData, [type === 'video' ? 'videoFile' : 'thumbnail']: file })

      if (type === 'thumbnail') {
        const reader = new FileReader()
        reader.onloadend = () => setPreview(reader.result)
        reader.readAsDataURL(file)
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.videoFile) {
      toast.error('Please select a video file')
      return
    }

    if (!formData.title.trim()) {
      toast.error('Please enter a title')
      return
    }

    try {
      const data = new FormData()
      data.append('title', formData.title)
      data.append('description', formData.description)
      data.append('category', formData.category)
      data.append('isPublic', formData.isPublic)
      data.append('videoFile', formData.videoFile)
      if (formData.thumbnail) {
        data.append('thumbnail', formData.thumbnail)
      }

      await uploadVideo(data, (percent) => {
        setProgress(percent)
      })

      toast.success('Video uploaded successfully!')
      navigate('/')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload video')
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">Upload Video</h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Video File Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Video File *</label>
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-purple-600 transition-colors cursor-pointer">
            <input
              type="file"
              accept="video/*"
              onChange={(e) => handleFileChange(e, 'video')}
              className="hidden"
              id="videoInput"
            />
            <label htmlFor="videoInput" className="cursor-pointer">
              <UploadIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-300">
                {formData.videoFile
                  ? `Selected: ${formData.videoFile.name}`
                  : 'Click to select video or drag and drop'}
              </p>
              <p className="text-sm text-gray-500 mt-2">MP4, WebM, or Ogg (Max 5GB)</p>
            </label>
          </div>
          {formData.videoFile && (
            <div className="mt-4 bg-gray-800 p-4 rounded-lg flex items-center justify-between">
              <span className="text-gray-300">{formData.videoFile.name}</span>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, videoFile: null })}
                className="text-red-400 hover:text-red-300"
              >
                <X size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
          <input
            type="text"
            maxLength={100}
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-purple-600 focus:outline-none"
            placeholder="Enter video title"
          />
          <p className="text-xs text-gray-500 mt-1">{formData.title.length}/100</p>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
          <textarea
            maxLength={5000}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-purple-600 focus:outline-none resize-none"
            placeholder="Enter video description"
            rows="5"
          />
          <p className="text-xs text-gray-500 mt-1">{formData.description.length}/5000</p>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-purple-600 focus:outline-none"
          >
            <option>Technology</option>
            <option>Gaming</option>
            <option>Music</option>
            <option>Sports</option>
            <option>Education</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>
        </div>

        {/* Thumbnail */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Thumbnail</label>
          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, 'thumbnail')}
                className="hidden"
                id="thumbnailInput"
              />
              <label
                htmlFor="thumbnailInput"
                className="block border-2 border-dashed border-gray-600 rounded-lg p-4 text-center hover:border-purple-600 transition-colors cursor-pointer"
              >
                <p className="text-gray-300">Click to upload thumbnail</p>
                <p className="text-sm text-gray-500 mt-1">PNG or JPG (Max 5MB)</p>
              </label>
            </div>
            {preview && (
              <div className="w-40 h-32 rounded-lg overflow-hidden border border-gray-700 relative">
                <img src={preview} alt="Thumbnail preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, thumbnail: null })
                    setPreview(null)
                  }}
                  className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded hover:bg-red-700"
                >
                  <X size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Visibility */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Visibility</label>
          <div className="flex items-center space-x-4">
            <input
              type="radio"
              id="public"
              checked={formData.isPublic}
              onChange={() => setFormData({ ...formData, isPublic: true })}
              className="w-4 h-4"
            />
            <label htmlFor="public" className="text-gray-300 cursor-pointer">
              Public - Anyone can find and watch your video
            </label>
          </div>
          <div className="flex items-center space-x-4 mt-2">
            <input
              type="radio"
              id="private"
              checked={!formData.isPublic}
              onChange={() => setFormData({ ...formData, isPublic: false })}
              className="w-4 h-4"
            />
            <label htmlFor="private" className="text-gray-300 cursor-pointer">
              Private - Only you can watch your video
            </label>
          </div>
        </div>

        {/* Progress Bar */}
        {progress > 0 && progress < 100 && (
          <div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-center text-gray-400 text-sm mt-2">{progress}%</p>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex space-x-4 pt-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || progress > 0}
            className={`btn-primary flex-1 ${loading || progress > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Uploading...' : 'Upload Video'}
          </button>
        </div>
      </form>
    </div>
  )
}
