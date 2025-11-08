'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { TrendingUp, Target, Mail, LogOut, User, MessageCircle } from 'lucide-react'

const API_URL = process.env.NEXT_PUBLIC_API_URL

interface Match {
  id: string
  fit_score: number
  score_breakdown: any
  sponsor: any
  opportunity: any
  status: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [sendingIntro, setSendingIntro] = useState<string | null>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')

    if (!token || !userData) {
      router.push('/login')
      return
    }

    setUser(JSON.parse(userData))
    fetchMatches(token)
  }, [])

  const fetchMatches = async (token: string) => {
    try {
      const response = await axios.get(`${API_URL}/matches`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setMatches(response.data.matches)
    } catch (error) {
      console.error('Failed to fetch matches:', error)
    } finally {
      setLoading(false)
    }
  }

  const sendIntroRequest = async (matchId: string) => {
    setSendingIntro(matchId)
    try {
      const token = localStorage.getItem('token')
      await axios.post(
        `${API_URL}/intro`,
        {
          match_id: matchId,
          message: "I'm interested in discussing this sponsorship opportunity. Let's connect!",
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      alert('Intro request sent successfully!')
    } catch (error) {
      alert('Failed to send intro request')
    } finally {
      setSendingIntro(null)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('company')
    localStorage.removeItem('sponsor')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading your matches...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">SponsorMatch Dashboard</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/messages')}
              className="flex items-center gap-2 text-white hover:text-blue-400 transition"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Messages</span>
            </button>
            <div className="flex items-center gap-2 text-white">
              <User className="w-5 h-5" />
              <span>{user?.full_name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Your Matches</h2>
          <p className="text-gray-400">
            {matches.length} {matches.length === 1 ? 'match' : 'matches'} found based on your
            profile
          </p>
        </div>

        {matches.length === 0 ? (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-12 border border-gray-700 text-center">
            <Target className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-white mb-2">No Matches Yet</h3>
            <p className="text-gray-400 mb-6">
              Complete your profile to start finding perfect sponsorship matches
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match) => (
              <div
                key={match.id}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition"
              >
                {/* Fit Score */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-400" />
                    <span className="text-sm font-medium text-gray-400">Fit Score</span>
                  </div>
                  <div
                    className={`text-3xl font-bold ${
                      match.fit_score >= 80
                        ? 'text-green-400'
                        : match.fit_score >= 60
                        ? 'text-blue-400'
                        : match.fit_score >= 40
                        ? 'text-yellow-400'
                        : 'text-orange-400'
                    }`}
                  >
                    {match.fit_score}
                  </div>
                </div>

                {/* Match Details */}
                <div className="mb-4">
                  {match.sponsor && (
                    <div className="mb-3">
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {match.sponsor.brand_name}
                      </h3>
                      <p className="text-sm text-gray-400">{match.sponsor.industry}</p>
                    </div>
                  )}

                  {match.opportunity && (
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {match.opportunity.title}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-2">
                        {match.opportunity.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                        {match.opportunity.location && (
                          <span>📍 {match.opportunity.location}</span>
                        )}
                        {match.opportunity.audience_size && (
                          <span>👥 {match.opportunity.audience_size.toLocaleString()}</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Score Breakdown */}
                {match.score_breakdown && (
                  <div className="mb-4 p-3 bg-gray-700/50 rounded-lg">
                    <div className="text-xs space-y-1">
                      {Object.entries(match.score_breakdown).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-gray-400">
                          <span className="capitalize">{key}:</span>
                          <span className="font-medium">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <button
                  onClick={() => sendIntroRequest(match.id)}
                  disabled={sendingIntro === match.id}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  <Mail className="w-4 h-4" />
                  {sendingIntro === match.id ? 'Sending...' : 'Send Intro Request'}
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
