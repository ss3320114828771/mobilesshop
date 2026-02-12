'use client'
import { useState } from 'react'

export default function DirectionsPage() {
  const [selectedBranch, setSelectedBranch] = useState('main')

  const branches = [
    {
      id: 'main',
      name: 'Main Branch',
      address: '123 Mobile Market, Main Boulevard, Gulberg, Lahore',
      phone: '+92 42 1234567',
      email: 'main@hafizsajidsyed.com',
      hours: 'Mon-Sat: 10:00 AM - 8:00 PM, Sun: 12:00 PM - 6:00 PM',
      landmark: 'Opposite City Hospital, Near Gulberg Chowk'
    },
    {
      id: 'dha',
      name: 'DHA Branch',
      address: '456 Phase 4, DHA, Lahore',
      phone: '+92 42 7654321',
      email: 'dha@hafizsajidsyed.com',
      hours: 'Mon-Sat: 11:00 AM - 9:00 PM, Sun: Closed',
      landmark: 'Near DHA Phase 4 Main Gate'
    },
    {
      id: 'johar',
      name: 'Johar Town Branch',
      address: '789 Block C, Johar Town, Lahore',
      phone: '+92 42 9876543',
      email: 'johar@hafizsajidsyed.com',
      hours: 'Mon-Sun: 11:00 AM - 10:00 PM',
      landmark: 'Opposite Emporium Mall'
    }
  ]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Directions
            </span>
          </h1>
          <p className="text-gray-300 text-lg">Find Your Nearest Hafiz Sajid Syed Mobile Store</p>
        </div>

        {/* Branch Selector */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {branches.map((branch) => (
            <button
              key={branch.id}
              onClick={() => setSelectedBranch(branch.id)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                selectedBranch === branch.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'glass-morphism text-white hover:bg-white/20'
              }`}
            >
              {branch.name}
            </button>
          ))}
        </div>

        {/* Branch Details */}
        {branches.map((branch) => (
          <div
            key={branch.id}
            className={`transition-all duration-500 ${
              selectedBranch === branch.id ? 'block' : 'hidden'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Map Placeholder */}
              <div className="glass-morphism p-4 rounded-2xl h-[400px] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-pink-900/50"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                    </div>
                    <h3 className="text-white text-xl font-bold mb-2">{branch.name}</h3>
                    <p className="text-gray-300">{branch.address}</p>
                  </div>
                </div>
              </div>

              {/* Branch Information */}
              <div className="space-y-6">
                <div className="glass-morphism p-6 rounded-2xl">
                  <h2 className="text-2xl font-bold text-white mb-6">Store Information</h2>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">Address</h3>
                        <p className="text-gray-400 text-sm mt-1">{branch.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">Phone</h3>
                        <p className="text-gray-400 text-sm mt-1">{branch.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">Email</h3>
                        <p className="text-gray-400 text-sm mt-1">{branch.email}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">Hours</h3>
                        <p className="text-gray-400 text-sm mt-1">{branch.hours}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">Landmark</h3>
                        <p className="text-gray-400 text-sm mt-1">{branch.landmark}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 transform hover:scale-105">
                    Get Directions
                  </button>
                  <button className="flex-1 px-6 py-3 glass-morphism border border-white/30 text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                    Call Store
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}