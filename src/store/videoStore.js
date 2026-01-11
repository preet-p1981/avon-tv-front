import { create } from 'zustand'
import api from '../services/api'

export const useVideoStore = create((set, get) => ({
  videos: [],
  trendingVideos: [],
  video: null,
  comments: [],
  playlists: [],
  history: [],
  loading: false,
  error: null,

  getVideos: async (page = 0, size = 12, category = null) => {
    try {
      set({ loading: true, error: null })
      const params = { page, size }
      if (category) params.category = category
      const response = await api.get('/videos', { params })
      set({ videos: response.data.content, loading: false })
      return response.data
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  getTrendingVideos: async () => {
    try {
      set({ loading: true, error: null })
      const response = await api.get('/videos/trending')
      set({ trendingVideos: response.data, loading: false })
      return response.data
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  getVideoById: async (id) => {
    try {
      set({ loading: true, error: null })
      const response = await api.get(`/videos/${id}`)
      set({ video: response.data, loading: false })
      return response.data
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  uploadVideo: async (formData, onProgress) => {
    try {
      set({ loading: true, error: null })
      const response = await api.post('/videos/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          onProgress?.(percentCompleted)
        }
      })
      set({ loading: false })
      return response.data
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  getComments: async (videoId, page = 0) => {
    try {
      const response = await api.get(`/comments/video/${videoId}`, { params: { page, size: 10 } })
      set({ comments: response.data.content })
      return response.data
    } catch (error) {
      set({ error: error.message })
      throw error
    }
  },

  addComment: async (videoId, content, parentId = null) => {
    try {
      const response = await api.post('/comments', { videoId, content, parentId })
      return response.data
    } catch (error) {
      throw error
    }
  },

  getPlaylists: async () => {
    try {
      const response = await api.get('/playlists')
      set({ playlists: response.data })
      return response.data
    } catch (error) {
      throw error
    }
  },

  addToPlaylist: async (playlistId, videoId) => {
    try {
      await api.post(`/playlists/${playlistId}/videos`, { videoId })
      return true
    } catch (error) {
      throw error
    }
  },

  getHistory: async () => {
    try {
      const response = await api.get('/history')
      set({ history: response.data })
      return response.data
    } catch (error) {
      throw error
    }
  },

  addToHistory: async (videoId) => {
    try {
      await api.post('/history', { videoId })
    } catch (error) {
      console.error('Failed to add to history:', error)
    }
  },

  likeVideo: async (videoId) => {
    try {
      const response = await api.post(`/videos/${videoId}/like`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  dislikeVideo: async (videoId) => {
    try {
      const response = await api.post(`/videos/${videoId}/dislike`)
      return response.data
    } catch (error) {
      throw error
    }
  }
}))
