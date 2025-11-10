'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface UserRegion {
  region: {
    id: string
    name: string
    type: string
    definition: string
  }
}

interface User {
  id: string
  name: string | null
  email: string
  role: string
  userRegions: UserRegion[]
}

interface Region {
  id: string
  name: string
  type: string
  definition: string
}

export default function AdminLicenseesPage() {
  const [licensees, setLicensees] = useState<User[]>([])
  const [regions, setRegions] = useState<Region[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedLicensee, setSelectedLicensee] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('')
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    checkAuth()
    fetchData()
  }, [])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/admin/login')
    }
  }

  const fetchData = async () => {
    try {
      const [licenseesRes, regionsRes] = await Promise.all([
        fetch('/api/admin/licensees'),
        fetch('/api/admin/regions'),
      ])

      if (!licenseesRes.ok || !regionsRes.ok) {
        throw new Error('Failed to fetch data')
      }

      const licenseesData = await licenseesRes.json()
      const regionsData = await regionsRes.json()

      setLicensees(licenseesData.data)
      setRegions(regionsData.data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleAssign = async () => {
    if (!selectedLicensee || !selectedRegion) {
      setError('Please select both licensee and region')
      return
    }

    try {
      const response = await fetch(`/api/admin/licensees/${selectedLicensee}/regions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ regionId: selectedRegion }),
      })

      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error?.message || 'Failed to assign region')
      }

      setSelectedLicensee('')
      setSelectedRegion('')
      setError('')
      fetchData()
    } catch (err: any) {
      setError(err.message)
    }
  }

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="font-mono text-xl font-bold text-accent">Admin - Licensees</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/admin/regions')}
                className="text-gray-700 hover:text-accent"
              >
                Regions
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="font-mono text-2xl font-bold mb-6">Assign Regions to Licensees</h2>

        {error && (
          <div className="bg-red-50 p-4 rounded-lg mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h3 className="font-mono text-lg font-bold mb-4">Assign Region</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Licensee
              </label>
              <select
                value={selectedLicensee}
                onChange={(e) => setSelectedLicensee(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2"
              >
                <option value="">Select licensee...</option>
                {licensees.map((licensee) => (
                  <option key={licensee.id} value={licensee.id}>
                    {licensee.name || licensee.email}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Region
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2"
              >
                <option value="">Select region...</option>
                {regions.map((region) => (
                  <option key={region.id} value={region.id}>
                    {region.name} ({region.type})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleAssign}
                disabled={!selectedLicensee || !selectedRegion}
                className="w-full px-4 py-2 bg-accent text-white rounded hover:bg-accent/90 disabled:opacity-50"
              >
                Assign Region
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned Region</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {licensees.map((licensee) => (
                <tr key={licensee.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {licensee.name || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {licensee.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {licensee.userRegions.length > 0
                      ? licensee.userRegions.map((ur) => `${ur.region.name} (${ur.region.type})`).join(', ')
                      : '-'
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {licensees.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No licensees found
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
