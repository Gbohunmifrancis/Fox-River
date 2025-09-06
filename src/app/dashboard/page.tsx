'use client'

import { useState, useEffect } from 'react'
import { Users, UserCheck, UserX, Calendar, TrendingUp, AlertTriangle } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import { useAuth } from '@/components/AuthProvider'

interface DashboardStats {
  totalInmates: number
  activeInmates: number
  inactiveInmates: number
  newThisMonth: number
}

interface RecentInmate {
  id: number
  name: string
  cellBlock: string
  createdAt: string
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalInmates: 0,
    activeInmates: 0,
    inactiveInmates: 0,
    newThisMonth: 0
  })
  const [recentInmates, setRecentInmates] = useState<RecentInmate[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Simulate network delay for realistic UX
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Hardcoded mock data for temporary use (backend suspended)
      const mockInmates = [
        {
          id: 1,
          name: 'Michael Scofield',
          cellBlock: 'A-Block',
          isActive: true,
          createdAt: '2024-12-01T10:00:00Z'
        },
        {
          id: 2,
          name: 'Lincoln Burrows',
          cellBlock: 'A-Block',
          isActive: true,
          createdAt: '2024-12-02T14:30:00Z'
        },
        {
          id: 3,
          name: 'Fernando Sucre',
          cellBlock: 'B-Block',
          isActive: true,
          createdAt: '2024-12-03T09:15:00Z'
        },
        {
          id: 4,
          name: 'Theodore Bagwell',
          cellBlock: 'C-Block',
          isActive: false,
          createdAt: '2024-11-28T16:45:00Z'
        },
        {
          id: 5,
          name: 'John Abruzzi',
          cellBlock: 'D-Block',
          isActive: true,
          createdAt: '2024-12-04T11:20:00Z'
        }
      ]
      
      const activeInmates = mockInmates.filter(inmate => inmate.isActive)
      const inactiveInmates = mockInmates.filter(inmate => !inmate.isActive)
      
      // Calculate new inmates this month
      const currentMonth = new Date().getMonth()
      const currentYear = new Date().getFullYear()
      const newThisMonth = mockInmates.filter(inmate => {
        const createdDate = new Date(inmate.createdAt)
        return createdDate.getMonth() === currentMonth && createdDate.getFullYear() === currentYear
      }).length

      setStats({
        totalInmates: mockInmates.length,
        activeInmates: activeInmates.length,
        inactiveInmates: inactiveInmates.length,
        newThisMonth
      })

      // Get recent inmates (last 5)
      const recent = mockInmates
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5)
        .map(inmate => ({
          id: inmate.id,
          name: inmate.name,
          cellBlock: inmate.cellBlock || 'Unassigned',
          createdAt: inmate.createdAt
        }))
      
      setRecentInmates(recent)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Total Inmates',
      value: stats.totalInmates,
      icon: <Users className="w-8 h-8 text-orange-500" />,
      bg: 'bg-blue-900',
      border: 'border-blue-500'
    },
    {
      title: 'Active Inmates',
      value: stats.activeInmates,
      icon: <UserCheck className="w-8 h-8 text-green-400" />,
      bg: 'bg-green-900',
      border: 'border-green-500'
    },
    {
      title: 'Inactive Inmates',
      value: stats.inactiveInmates,
      icon: <UserX className="w-8 h-8 text-red-400" />,
      bg: 'bg-red-900',
      border: 'border-red-500'
    },
    {
      title: 'New This Month',
      value: stats.newThisMonth,
      icon: <TrendingUp className="w-8 h-8 text-purple-400" />,
      bg: 'bg-purple-900',
      border: 'border-purple-500'
    }
  ]

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gray-900">
        <Sidebar currentPage="dashboard" />
        {/* Responsive: No margin on mobile, sidebar margin on desktop */}
        <div className="flex-1 flex items-center justify-center lg:ml-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-900">
      <Sidebar currentPage="dashboard" />
      
      {/* Responsive Layout: 
          - Mobile: Full width (sidebar overlays)
          - Desktop: Account for sidebar with ml-64 */}
      <div className="flex-1 p-4 lg:p-8 lg:ml-64 min-h-screen">
        {/* Header with responsive padding */}
        <div className="mb-6 lg:mb-8 pt-16 lg:pt-0">
          <div className="opacity-100">
            <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
              Welcome back, {user?.name}
            </h1>
            <p className="text-gray-400 text-sm lg:text-base">
              Fox River Penitentiary Management Dashboard
            </p>
          </div>
        </div>

        {/* Responsive Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 mb-6 lg:mb-8">
          {statCards.map((card, index) => (
            <div
              key={card.title}
              className={`p-4 lg:p-6 rounded-lg border ${card.bg} ${card.border} bg-opacity-20`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="mb-2 lg:mb-0">
                  <p className="text-gray-400 text-xs lg:text-sm mb-1">{card.title}</p>
                  <p className="text-xl lg:text-3xl font-bold text-white">{card.value}</p>
                </div>
                <div className="self-end lg:self-auto">
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Responsive Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Recent Inmates */}
          <div className="bg-gray-800 rounded-lg p-4 lg:p-6 border border-gray-600">
            <h2 className="text-lg lg:text-xl font-bold text-white mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2 text-orange-500" />
              Recent Inmates
            </h2>
            
            <div className="space-y-3">
              {recentInmates.length > 0 ? (
                recentInmates.map((inmate, index) => (
                  <div
                    key={inmate.id}
                    className="flex items-center justify-between p-3 bg-gray-900 rounded-md"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-white font-medium truncate">{inmate.name}</p>
                      <p className="text-gray-400 text-sm">{inmate.cellBlock}</p>
                    </div>
                    <p className="text-gray-400 text-xs lg:text-sm ml-2 flex-shrink-0">
                      {new Date(inmate.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-center py-4">No inmates found</p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gray-800 rounded-lg p-4 lg:p-6 border border-gray-600">
            <h2 className="text-lg lg:text-xl font-bold text-white mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-orange-500" />
              Quick Actions
            </h2>
            
            <div className="space-y-3">
              <button className="w-full p-3 lg:p-4 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition-colors flex items-center justify-center text-sm lg:text-base">
                <Users className="w-4 lg:w-5 h-4 lg:h-5 mr-2" />
                Add New Inmate
              </button>
              
              <button className="w-full p-3 lg:p-4 bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors flex items-center justify-center text-sm lg:text-base">
                <Calendar className="w-4 lg:w-5 h-4 lg:h-5 mr-2" />
                Generate Report
              </button>
              
              <button className="w-full p-3 lg:p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors flex items-center justify-center text-sm lg:text-base">
                <AlertTriangle className="w-4 lg:w-5 h-4 lg:h-5 mr-2" />
                System Alerts
              </button>
            </div>
          </div>
        </div>

        {/* System Status - Responsive */}
        <div className="mt-6 lg:mt-8 bg-yellow-900 bg-opacity-20 border border-yellow-500 rounded-lg p-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-400 rounded-full mr-3 animate-pulse flex-shrink-0"></div>
            <p className="text-yellow-200 text-sm lg:text-base">
              System Status: Running with mock data (Backend temporarily suspended)
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}