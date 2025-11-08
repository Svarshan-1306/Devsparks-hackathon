'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export default function SponsorOnboardingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [sponsorData, setSponsorData] = useState({
    brand_name: '',
    industry: '',
    description: '',
    website: '',
    budget_range_min: '',
    budget_range_max: '',
    target_audience: '',
    preferred_locations: [] as string[],
    preferred_industries: [] as string[],
    values: [] as string[],
    objectives: [] as string[],
  })

  const industryOptions = ['Technology', 'Healthcare', 'Finance', 'Education', 'Entertainment', 'Retail', 'Manufacturing']
  const locationOptions = ['San Francisco, CA', 'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Austin, TX', 'Seattle, WA', 'Boston, MA', 'Remote/Virtual']
  const objectiveOptions = ['Brand Awareness', 'Lead Generation', 'Community Building', 'Product Launch', 'Thought Leadership', 'Networking']
  const valueOptions = ['Innovation', 'Diversity', 'Sustainability', 'Education', 'Social Impact', 'Quality']

  const toggleArrayItem = (field: 'preferred_locations' | 'preferred_industries' | 'values' | 'objectives', item: string) => {
    setSponsorData((prev) => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter((i) => i !== item)
        : [...prev[field], item],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      
      if (!token) {
        setError('Please log in again to continue')
        router.push('/login')
        return
      }

      const response = await axios.post(
        `${API_URL}/sponsors`,
        {
          ...sponsorData,
          budget_range_min: parseInt(sponsorData.budget_range_min),
          budget_range_max: parseInt(sponsorData.budget_range_max),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      localStorage.setItem('sponsor', JSON.stringify(response.data.sponsor))
      
      // Generate matches for this sponsor
      await axios.post(
        `${API_URL}/matches/generate`,
        { sponsor_id: response.data.sponsor.id },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      router.push('/dashboard')
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Failed to create sponsor profile'
      
      // If token is invalid, redirect to login
      if (errorMsg.includes('token') || err.response?.status === 401 || err.response?.status === 403) {
        setError('Your session has expired. Please log in again.')
        setTimeout(() => {
          localStorage.clear()
          router.push('/login')
        }, 2000)
      } else {
        setError(errorMsg)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
          <h1 className="text-3xl font-bold text-white mb-6">Create Sponsor Profile</h1>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Brand Name *
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                value={sponsorData.brand_name}
                onChange={(e) => setSponsorData({ ...sponsorData, brand_name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Industry</label>
              <select
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                value={sponsorData.industry}
                onChange={(e) => setSponsorData({ ...sponsorData, industry: e.target.value })}
              >
                <option value="">Select Industry</option>
                {industryOptions.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Description
              </label>
              <textarea
                rows={3}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                value={sponsorData.description}
                onChange={(e) => setSponsorData({ ...sponsorData, description: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Website</label>
              <input
                type="url"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                value={sponsorData.website}
                onChange={(e) => setSponsorData({ ...sponsorData, website: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Budget Min ($)
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  value={sponsorData.budget_range_min}
                  onChange={(e) =>
                    setSponsorData({ ...sponsorData, budget_range_min: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Budget Max ($)
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  value={sponsorData.budget_range_max}
                  onChange={(e) =>
                    setSponsorData({ ...sponsorData, budget_range_max: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Target Audience
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="e.g., Tech professionals, entrepreneurs, developers"
                value={sponsorData.target_audience}
                onChange={(e) =>
                  setSponsorData({ ...sponsorData, target_audience: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Preferred Locations
              </label>
              <div className="grid grid-cols-2 gap-2">
                {locationOptions.map((location) => (
                  <button
                    key={location}
                    type="button"
                    onClick={() => toggleArrayItem('preferred_locations', location)}
                    className={`px-3 py-2 rounded-lg border text-sm transition ${
                      sponsorData.preferred_locations.includes(location)
                        ? 'bg-purple-600 border-purple-500 text-white'
                        : 'bg-gray-700 border-gray-600 text-gray-300 hover:border-gray-500'
                    }`}
                  >
                    {location}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Preferred Industries
              </label>
              <div className="grid grid-cols-2 gap-2">
                {industryOptions.map((industry) => (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => toggleArrayItem('preferred_industries', industry)}
                    className={`px-3 py-2 rounded-lg border text-sm transition ${
                      sponsorData.preferred_industries.includes(industry)
                        ? 'bg-purple-600 border-purple-500 text-white'
                        : 'bg-gray-700 border-gray-600 text-gray-300 hover:border-gray-500'
                    }`}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Objectives</label>
              <div className="grid grid-cols-2 gap-2">
                {objectiveOptions.map((objective) => (
                  <button
                    key={objective}
                    type="button"
                    onClick={() => toggleArrayItem('objectives', objective)}
                    className={`px-3 py-2 rounded-lg border text-sm transition ${
                      sponsorData.objectives.includes(objective)
                        ? 'bg-purple-600 border-purple-500 text-white'
                        : 'bg-gray-700 border-gray-600 text-gray-300 hover:border-gray-500'
                    }`}
                  >
                    {objective}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Values</label>
              <div className="grid grid-cols-3 gap-2">
                {valueOptions.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggleArrayItem('values', value)}
                    className={`px-3 py-2 rounded-lg border text-sm transition ${
                      sponsorData.values.includes(value)
                        ? 'bg-purple-600 border-purple-500 text-white'
                        : 'bg-gray-700 border-gray-600 text-gray-300 hover:border-gray-500'
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
            >
              {loading ? 'Creating Profile...' : 'Create Profile & Find Matches'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
