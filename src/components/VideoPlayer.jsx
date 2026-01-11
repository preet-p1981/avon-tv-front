import { useState, useEffect } from 'react'
import ReactPlayer from 'react-player'
import { Volume2, Settings, FullscreenIcon } from 'lucide-react'

export default function VideoPlayer({ videoUrl, poster }) {
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.8)
  const [played, setPlayed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [quality, setQuality] = useState('720p')
  const [showSettings, setShowSettings] = useState(false)

  const qualityOptions = ['360p', '480p', '720p', '1080p']

  const formatTime = (seconds) => {
    const date = new Date(seconds * 1000)
    const hh = date.getUTCHours()
    const mm = date.getUTCMinutes()
    const ss = ('0' + date.getUTCSeconds()).slice(-2)
    if (hh) {
      return `${hh}:${('0' + mm).slice(-2)}:${ss}`
    }
    return `${mm}:${ss}`
  }

  return (
    <div className="video-player w-full">
      <div className="relative w-full bg-black">
        <ReactPlayer
          url={`${videoUrl}?quality=${quality}`}
          playing={playing}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          volume={volume}
          onSeek={(played) => setPlayed(played)}
          onProgress={(state) => setPlayed(state.played)}
          onDuration={setDuration}
          width="100%"
          height="100%"
          pip
          stopOnUnmount
          light={poster}
          progressInterval={1000}
          playsinline
          controls={false}
          config={{
            youtube: {
              playerVars: { showinfo: 1 }
            }
          }}
        />

        {/* Custom Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 opacity-0 hover:opacity-100 transition-opacity group">
          {/* Progress Bar */}
          <div
            className="w-full h-1 bg-gray-600 rounded cursor-pointer mb-2 hover:h-2 transition-all"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const newPlayed = (e.clientX - rect.left) / rect.width
              setPlayed(newPlayed)
            }}
          >
            <div
              className="h-full bg-red-600 rounded"
              style={{ width: `${played * 100}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setPlaying(!playing)}
                className="text-white hover:text-gray-300 transition-colors"
              >
                {playing ? '⏸' : '▶'}
              </button>

              <div className="flex items-center space-x-2">
                <Volume2 size={18} className="text-gray-300" />
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-20 cursor-pointer"
                />
              </div>

              <span className="text-sm text-gray-300">
                {formatTime(duration * played)} / {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <div className="relative">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  <Settings size={18} />
                </button>
                {showSettings && (
                  <div className="absolute right-0 bottom-10 bg-gray-900 border border-gray-700 rounded-lg shadow-lg p-2 min-w-max">
                    {qualityOptions.map((q) => (
                      <button
                        key={q}
                        onClick={() => {
                          setQuality(q)
                          setShowSettings(false)
                        }}
                        className={`block w-full text-left px-4 py-2 rounded hover:bg-gray-800 transition-colors text-sm ${
                          quality === q ? 'text-purple-400' : 'text-gray-300'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button className="text-white hover:text-gray-300 transition-colors">
                <FullscreenIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
