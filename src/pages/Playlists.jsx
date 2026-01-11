import { useState, useEffect } from 'react'
import { useVideoStore } from '../store/videoStore'
import { Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function Playlists() {
  const { playlists, getPlaylists } = useVideoStore()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newPlaylistName, setNewPlaylistName] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadPlaylists()
  }, [])

  const loadPlaylists = async () => {
    try {
      await getPlaylists()
    } catch (error) {
      toast.error('Failed to load playlists')
    }
  }

  const handleCreatePlaylist = async (e) => {
    e.preventDefault()
    if (!newPlaylistName.trim()) {
      toast.error('Please enter a playlist name')
      return
    }

    try {
      setLoading(true)
      await api.post('/playlists', { name: newPlaylistName })
      setNewPlaylistName('')
      setShowCreateForm(false)
      await loadPlaylists()
      toast.success('Playlist created successfully')
    } catch (error) {
      toast.error('Failed to create playlist')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">My Playlists</h1>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Create Playlist</span>
        </button>
      </div>

      {/* Create Form */}
      {showCreateForm && (
        <form onSubmit={handleCreatePlaylist} className="mb-8 bg-gray-800 p-6 rounded-lg">
          <input
            type="text"
            value={newPlaylistName}
            onChange={(e) => setNewPlaylistName(e.target.value)}
            placeholder="Playlist name"
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-purple-600 focus:outline-none mb-4"
          />
          <div className="flex space-x-2">
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Creating...' : 'Create'}
            </button>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Playlists Grid */}
      {playlists.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {playlists.map((playlist) => (
            <div key={playlist.id} className="card-hover bg-gray-800 rounded-lg overflow-hidden">
              <div className="relative w-full pb-[56.25%] bg-black">
                {playlist.videos && playlist.videos[0] ? (
                  <img
                    src={playlist.videos[0].thumbnail}
                    alt={playlist.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                    <span className="text-3xl">📋</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <span className="text-white text-sm font-semibold">{playlist.videos?.length || 0} videos</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg truncate">{playlist.name}</h3>
                <p className="text-sm text-gray-400">{playlist.videos?.length || 0} videos</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No playlists yet</p>
          <p className="text-gray-500">Create a playlist to save your favorite videos</p>
        </div>
      )}
    </div>
  )
}
