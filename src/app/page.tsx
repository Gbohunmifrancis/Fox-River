'use client'

import Link from 'next/link'
import { Lock, Shield, Users, FileText } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: <Users className="w-12 h-12 text-orange-500" />,
      title: "Inmate Management",
      description: "Complete database of all Fox River inmates with detailed records and profiles"
    },
    {
      icon: <Shield className="w-12 h-12 text-orange-500" />,
      title: "Secure Access", 
      description: "Warden-only authentication ensures only authorized personnel can access sensitive data"
    },
    {
      icon: <FileText className="w-12 h-12 text-orange-500" />,
      title: "Detailed Records",
      description: "Track sentence years, family details, cell blocks, and complete inmate histories"
    },
    {
      icon: <Lock className="w-12 h-12 text-orange-500" />,
      title: "Maximum Security",
      description: "State-of-the-art security protocols to protect confidential prison information"
    }
  ]

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{
      backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/images/Fox-River-exterior.jpg')"
    }}>
      {/* Navigation */}
      <nav className="bg-gray-900 bg-opacity-90 shadow-lg border-b border-orange-500">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Lock className="w-8 h-8 text-orange-500" />
            <h1 className="text-2xl font-bold text-white">Fox River Penitentiary</h1>
          </div>
          <Link 
            href="/login"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            Warden Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-4xl">
          <div className="opacity-100">
            <h1 className="text-6xl font-bold mb-6 text-white">
              FOX RIVER
              <span className="block text-orange-500">PENITENTIARY</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              State-of-the-art correctional facility management system.
              <br />
              Secure. Professional. Comprehensive.
            </p>

            <Link 
              href="/login"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Access Warden Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black bg-opacity-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-white">
            System Features
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 p-6 rounded-lg text-center hover:bg-opacity-20 transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 p-8 rounded-lg">
              <h3 className="text-4xl font-bold text-orange-500 mb-2">500+</h3>
              <p className="text-gray-300">Inmates Managed</p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 p-8 rounded-lg">
              <h3 className="text-4xl font-bold text-orange-500 mb-2">24/7</h3>
              <p className="text-gray-300">Security Monitoring</p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 p-8 rounded-lg">
              <h3 className="text-4xl font-bold text-orange-500 mb-2">100%</h3>
              <p className="text-gray-300">Secure Access</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 border-t border-orange-500">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 Fox River Penitentiary Management System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
