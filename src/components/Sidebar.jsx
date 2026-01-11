import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Home, Flame, Clock, ListVideo, Heart, Menu, X } from 'lucide-react'

export default function Sidebar() {
  const location = useLocation()
  const { isAuthenticated } = useAuthStore()
  const [isOpen, setIsOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  const mainLinks = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Flame, label: 'Trending', path: '/trending' }
  ]

  const userLinks = isAuthenticated ? [
    { icon: Clock, label: 'History', path: '/history' },
    { icon: ListVideo, label: 'Playlists', path: '/playlists' },
    { icon: Heart, label: 'Likes', path: '/likes' }
  ] : []

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="hidden max-md:fixed bottom-6 right-6 z-40 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed md:relative h-full bg-gray-900 border-r border-gray-800 w-64 transition-all duration-300 z-30
          ${isOpen ? 'left-0' : '-left-64'} md:left-0
        `}
      >
        <div className="h-full overflow-y-auto py-6">
          {/* Main Links */}
          <div className="px-4 space-y-2 mb-6">
            {mainLinks.map(({ icon: Icon, label, path }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${
                  isActive(path)
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Icon size={20} />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          {/* User Links */}
          {isAuthenticated && (
            <>
              <hr className="border-gray-800 my-4" />
              <div className="px-4 mb-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Your Library
                </h3>
                <div className="space-y-2">
                  {userLinks.map(({ icon: Icon, label, path }) => (
                    <Link
                      key={path}
                      to={path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${
                        isActive(path)
                          ? 'bg-purple-600 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      <Icon size={20} />
                      <span>{label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Footer */}
          <hr className="border-gray-800 my-4" />
          <div className="px-4 text-xs text-gray-500 space-y-2">
            <p>© 2024 Anom TV</p>
            <p>All rights reserved</p>
          </div>
        </div>
      </aside>
    </>
  )
}
