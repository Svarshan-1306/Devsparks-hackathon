'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export default function CompanyOnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [companyData, setCompanyData] = useState({
    company_name: '',
    industry: '',
    description: '',
    website: '',
    location: '',
    employee_count: '',
  })

  const [opportunityData, setOpportunityData] = useState({
    title: '',
    description: '',
    audience_size: '',
    location: '',
    budget_min: '',
    budget_max: '',
    objectives: [] as string[],
    industry: '',
  })

  const objectiveOptions = [
    'Brand Awareness',
    'Lead Generation',
    'Community Building',
    'Product Launch',
    'Thought Leadership',
    'Networking',
  ]

  const handleCompanySubmit = async (e: React.FormEvent) => {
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

      const response = await axios.post(`${API_URL}/companies`, companyData, {
        headers: { Authorization: `Bearer ${token}` },
      })

      localStorage.setItem('company', JSON.stringify(response.data.company))
      setStep(2)
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Failed to create company'
      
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

  const handleOpportunitySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      const company = JSON.parse(localStorage.getItem('company') || '{}')

      await axios.post(
        `${API_URL}/opportunities`,
        {
          ...opportunityData,
          company_id: company.id,
          audience_size: parseInt(opportunityData.audience_size),
          budget_min: parseInt(opportunityData.budget_min),
          budget_max: parseInt(opportunityData.budget_max),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      router.push('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create opportunity')
    } finally {
      setLoading(false)
    }
  }

  const toggleObjective = (objective: string) => {
    setOpportunityData((prev) => ({
      ...prev,
      objectives: prev.objectives.includes(objective)
        ? prev.objectives.filter((o) => o !== objective)
        : [...prev.objectives, objective],
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">
              {step === 1 ? 'Company Information' : 'Sponsorship Opportunity'}
            </h1>
            <span className="text-gray-400">Step {step} of 2</span>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleCompanySubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  value={companyData.company_name}
                  onChange={(e) =>
                    setCompanyData({ ...companyData, company_name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Industry
                </label>
                <select
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  value={companyData.industry}
                  onChange={(e) => setCompanyData({ ...companyData, industry: e.target.value })}
                >
                  <option value="">Select Industry</option>
                  <option value="Technology">Technology</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Finance">Finance</option>
                  <option value="Education">Education</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  value={companyData.description}
                  onChange={(e) =>
                    setCompanyData({ ...companyData, description: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Website</label>
                <input
                  type="url"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  value={companyData.website}
                  onChange={(e) => setCompanyData({ ...companyData, website: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  value={companyData.location}
                  onChange={(e) => setCompanyData({ ...companyData, location: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Next Step →'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleOpportunitySubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Opportunity Title *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  value={opportunityData.title}
                  onChange={(e) =>
                    setOpportunityData({ ...opportunityData, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  value={opportunityData.description}
                  onChange={(e) =>
                    setOpportunityData({ ...opportunityData, description: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Audience Size
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    value={opportunityData.audience_size}
                    onChange={(e) =>
                      setOpportunityData({ ...opportunityData, audience_size: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    value={opportunityData.location}
                    onChange={(e) =>
                      setOpportunityData({ ...opportunityData, location: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Budget Min ($)
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    value={opportunityData.budget_min}
                    onChange={(e) =>
                      setOpportunityData({ ...opportunityData, budget_min: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Budget Max ($)
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    value={opportunityData.budget_max}
                    onChange={(e) =>
                      setOpportunityData({ ...opportunityData, budget_max: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Objectives
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {objectiveOptions.map((objective) => (
                    <button
                      key={objective}
                      type="button"
                      onClick={() => toggleObjective(objective)}
                      className={`px-4 py-2 rounded-lg border transition ${
                        opportunityData.objectives.includes(objective)
                          ? 'bg-blue-600 border-blue-500 text-white'
                          : 'bg-gray-700 border-gray-600 text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      {objective}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Opportunity'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
