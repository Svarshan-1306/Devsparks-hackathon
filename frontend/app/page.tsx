'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Rocket, Target, TrendingUp, Users, CheckCircle, ArrowRight } from 'lucide-react'

export default function HomePage() {
  const [userType, setUserType] = useState<'company' | 'sponsor' | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Rocket className="w-8 h-8 text-blue-400" />
            <h1 className="text-2xl font-bold text-white">SponsorMatch</h1>
          </div>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-white hover:text-blue-400 transition"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Find Your Perfect
          <span className="text-blue-400"> Sponsorship Match</span>
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
          AI-powered platform connecting companies seeking sponsors with brands looking for
          the perfect opportunity. Get matched based on audience, industry, budget, and goals.
        </p>

        {/* CTA Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
          <div
            className={`p-8 rounded-xl border-2 transition cursor-pointer ${
              userType === 'company'
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
            }`}
            onClick={() => setUserType('company')}
          >
            <Target className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">I Need Sponsors</h3>
            <p className="text-gray-300 mb-6">
              List your event or project and get matched with sponsors who align with your
              audience and goals.
            </p>
            <Link
              href="/onboard/company"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            className={`p-8 rounded-xl border-2 transition cursor-pointer ${
              userType === 'sponsor'
                ? 'border-purple-500 bg-purple-500/10'
                : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
            }`}
            onClick={() => setUserType('sponsor')}
          >
            <TrendingUp className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">I Am a Sponsor</h3>
            <p className="text-gray-300 mb-6">
              Discover sponsorship opportunities that match your brand, budget, and marketing
              objectives.
            </p>
            <Link
              href="/onboard/sponsor"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 bg-gray-800/50 rounded-xl">
            <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-white mb-2">AI-Powered Matching</h4>
            <p className="text-gray-400">
              Get a fit score (0-100) based on audience, industry, location, budget, and more
            </p>
          </div>

          <div className="p-6 bg-gray-800/50 rounded-xl">
            <Users className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-white mb-2">Direct Connections</h4>
            <p className="text-gray-400">
              Send intro requests and connect directly with your perfect match
            </p>
          </div>

          <div className="p-6 bg-gray-800/50 rounded-xl">
            <Target className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-white mb-2">Smart Dashboard</h4>
            <p className="text-gray-400">
              View all your matches, track conversations, and manage opportunities in one place
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-black/30 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-gray-400">
          <p>&copy; 2025 SponsorMatch. Built for Hackathon 2025.</p>
          <p className="text-sm mt-2">
            AI-assisted development using GitHub Copilot and ChatGPT
          </p>
        </div>
      </footer>
    </div>
  )
}
