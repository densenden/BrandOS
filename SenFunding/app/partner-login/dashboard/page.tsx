'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface Metrics {
  totalLeads: number
  totalCustomers: number
  conversionRate: number
  totalRevenue: number
  averagePackageValue: number
}

export default function LicenseeDashboard() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    checkAuth()
    fetchMetrics()
  }, [])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/partner-login')
    }
  }

  const fetchMetrics = async () => {
    try {
      const response = await fetch('/api/licensee/dashboard/metrics')
      if (!response.ok) {
        throw new Error('Failed to fetch metrics')
      }
      const result = await response.json()
      setMetrics(result.data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/partner-login')
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-600">Error: {error}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="font-mono text-xl font-bold text-accent">
                Partner Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/partner-login/dashboard/customers')}
                className="text-gray-700 hover:text-accent"
              >
                Customers
              </button>
              <button
                onClick={() => router.push('/partner-login/dashboard/leads')}
                className="text-gray-700 hover:text-accent"
              >
                Leads
              </button>
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-accent"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="font-mono text-2xl font-bold mb-6">Dashboard</h2>
        
        {metrics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500">Total Leads</h3>
              <p className="text-3xl font-bold text-accent mt-2">{metrics.totalLeads}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500">Conversion Rate</h3>
              <p className="text-3xl font-bold text-accent mt-2">{metrics.conversionRate.toFixed(1)}%</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
              <p className="text-3xl font-bold text-accent mt-2">€{metrics.totalRevenue.toFixed(2)}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500">Avg Package Value</h3>
              <p className="text-3xl font-bold text-accent mt-2">€{metrics.averagePackageValue.toFixed(2)}</p>
            </div>
          </div>
        )}

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-mono text-lg font-bold mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <button
              onClick={() => router.push('/partner-login/dashboard/customers')}
              className="w-full text-left px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded"
            >
              View Customers
            </button>
            <button
              onClick={() => router.push('/partner-login/dashboard/leads/new')}
              className="w-full text-left px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded"
            >
              Create New Lead
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

