'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Menu, 
  X, 
  Users, 
  Home, 
  LogOut, 
  Shield, 
  User,
  Settings,
  FileText
} from 'lucide-react'
import { useAuth } from '@/components/AuthProvider'

interface SidebarProps {
  currentPage: string
}

export default function Sidebar({ currentPage }: SidebarProps) {
  // Start with sidebar closed on mobile, open on desktop
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()
  const router = useRouter()

  const menuItems = [
    {
      href: '/dashboard',
      icon: <Home className="w-5 h-5" />,
      label: 'Dashboard',
      id: 'dashboard'
    },
    {
      href: '/dashboard/inmates',
      icon: <Users className="w-5 h-5" />,
      label: 'Inmates',
      id: 'inmates'
    },
    {
      href: '/dashboard/reports',
      icon: <FileText className="w-5 h-5" />,
      label: 'Reports',
      id: 'reports'
    },
    {
      href: '/dashboard/settings',
      icon: <Settings className="w-5 h-5" />,
      label: 'Settings',
      id: 'settings'
    }
  ]

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const closeMobileSidebar = () => {
    if (window.innerWidth < 1024) {
      setIsOpen(false)
    }
  }

  return (
    <>
      {/* Mobile Menu Button - Only shows when sidebar is CLOSED */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition-colors shadow-lg"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}

      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full bg-gray-800 shadow-lg border-r border-orange-500 z-50 
        transition-transform duration-300 ease-in-out
        w-64
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full justify-between">
          {/* Header with Close Button */}
          <div className="p-6 border-b border-orange-500">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Shield className="w-8 h-8 text-orange-500" />
                <div>
                  <h2 className="text-xl font-bold text-white">Fox River</h2>
                  <p className="text-sm text-gray-400">Penitentiary</p>
                </div>
              </div>
              
              {/* Close Button - Only shows on mobile when sidebar is open */}
              <button
                onClick={() => setIsOpen(false)}
                className="lg:hidden p-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-600">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-white font-medium truncate">{user?.name}</p>
                <p className="text-sm text-gray-400">Warden</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={closeMobileSidebar}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      currentPage === item.id
                        ? 'bg-orange-500 text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-600">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 w-full px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}