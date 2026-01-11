import { useState, useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import api from '../services/api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Users, Video, TrendingUp, AlertCircle } from 'lucide-react'

export default function AdminDashboard() {
  const { user } = useAuthStore()
  const [stats, setStats] = useState(null)
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = async () => {
    try {
      setLoading(true)
      const statsResponse = await api.get('/admin/stats')
      const reportsResponse = await api.get('/admin/reports')
      setStats(statsResponse.data)
      setReports(reportsResponse.data)
    } catch (error) {
      console.error('Failed to load dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!user?.isAdmin) {
    return <div className="text-center py-12"><p className="text-red-400">Access Denied</p></div>
  }

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><div className="loading-spinner"></div></div>
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Videos</p>
                <p className="text-3xl font-bold mt-2">{stats.totalVideos}</p>
              </div>
              <Video className="w-10 h-10 text-purple-600" />
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Users</p>
                <p className="text-3xl font-bold mt-2">{stats.totalUsers}</p>
              </div>
              <Users className="w-10 h-10 text-purple-600" />
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Views</p>
                <p className="text-3xl font-bold mt-2">{stats.totalViews}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-purple-600" />
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Reports</p>
                <p className="text-3xl font-bold mt-2">{reports.length}</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-600" />
            </div>
          </div>
        </div>
      )}

      {/* Chart */}
      {stats?.viewsPerDay && (
        <div className="bg-gray-800 p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold mb-4">Views per Day</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.viewsPerDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis dataKey="date" stroke="#a0aec0" />
              <YAxis stroke="#a0aec0" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #404040' }} />
              <Legend />
              <Bar dataKey="views" fill="#667eea" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Reports Table */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold">Recent Reports</h2>
        </div>
        {reports.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium">Video</th>
                  <th className="px-6 py-3 text-left text-sm font-medium">Reason</th>
                  <th className="px-6 py-3 text-left text-sm font-medium">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {reports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-3">{report.video?.title}</td>
                    <td className="px-6 py-3">{report.reason}</td>
                    <td className="px-6 py-3">{new Date(report.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        report.status === 'PENDING'
                          ? 'bg-yellow-600 text-yellow-100'
                          : report.status === 'RESOLVED'
                          ? 'bg-green-600 text-green-100'
                          : 'bg-red-600 text-red-100'
                      }`}>
                        {report.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6 text-center text-gray-400">No reports</div>
        )}
      </div>
    </div>
  )
}
