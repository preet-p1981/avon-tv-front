import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Menu, X, Search, Upload, User, LogOut, Home, TrendingUp } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Navbar() {
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuthStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
    }
  }

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
    toast.success('Logged out successfully')
    navigate('/')
  }

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 font-bold text-2xl">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white">AT</span>
            </div>
            <span className="gradient-text">Anom TV</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-8 max-w-md">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800 text-white rounded-full border border-gray-700 focus:outline-none focus:border-purple-600 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors"
              >
                <Search size={20} />
              </button>
            </div>
          </form>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <Link to="/trending" className="hidden md:flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
              <TrendingUp size={20} />
              <span className="text-sm">Trending</span>
            </Link>

            {isAuthenticated ? (
              <>
                <Link to="/upload" className="hidden md:flex btn-primary">
                  <Upload size={18} />
                  <span className="ml-2">Upload</span>
                </Link>

                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center hover:opacity-80 transition-opacity"
                  >
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.username} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <span className="text-white font-semibold">{user?.username?.charAt(0).toUpperCase()}</span>
                    )}
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700 py-2">
                      <Link
                        to={`/channel/${user?.id}`}
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-700 transition-colors"
                      >
                        <User size={18} />
                        <span>My Channel</span>
                      </Link>
                      <Link
                        to="/playlists"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-700 transition-colors"
                      >
                        <span>📋 Playlists</span>
                      </Link>
                      <Link
                        to="/history"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-700 transition-colors"
                      >
                        <span>⏱️ History</span>
                      </Link>
                      <hr className="border-gray-700 my-2" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-700 transition-colors text-red-400"
                      >
                        <LogOut size={18} />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hidden md:block btn-secondary">
                  Login
                </Link>
                <Link to="/register" className="hidden md:block btn-primary">
                  Sign Up
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-400 hover:text-white"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 text-white rounded-full border border-gray-700 focus:outline-none focus:border-purple-600"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  <Search size={18} />
                </button>
              </div>
            </form>
            <div className="space-y-2">
              <Link to="/" className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
                <Home size={18} className="inline mr-2" />
                Home
              </Link>
              <Link to="/trending" className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
                <TrendingUp size={18} className="inline mr-2" />
                Trending
              </Link>
              {isAuthenticated ? (
                <>
                  <Link to="/upload" className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
                    <Upload size={18} className="inline mr-2" />
                    Upload
                  </Link>
                  <Link to={`/channel/${user?.id}`} className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
                    <User size={18} className="inline mr-2" />
                    My Channel
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-800 rounded transition-colors text-red-400"
                  >
                    <LogOut size={18} className="inline mr-2" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
                    Login
                  </Link>
                  <Link to="/register" className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
