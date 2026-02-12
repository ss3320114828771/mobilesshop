'use client'
import { useState } from 'react'
import Link from 'next/link'
import { formatCurrency, formatDate } from '@/lib/utils'

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [activeTab, setActiveTab] = useState('dashboard')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple admin login - in production, use proper authentication
    if (email === 'admin@hafizsajidsyed.com' && password === 'admin123') {
      setIsLoggedIn(true)
    } else {
      alert('Invalid credentials')
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="max-w-md w-full px-4">
          <div className="glass-morphism p-8 rounded-2xl">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Admin Login</h2>
              <p className="text-gray-400">Enter your credentials to access admin panel</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="admin@hafizsajidsyed.com"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-pink-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105"
              >
                Login to Admin Panel
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm">
                Demo credentials: admin@hafizsajidsyed.com / admin123
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Admin Dashboard - Only shown when logged in
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Admin Panel
              </span>
            </h1>
            <p className="text-gray-400">Welcome back, Admin</p>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="px-6 py-3 glass-morphism border border-white/30 text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
          >
            Logout
          </button>
        </div>

        {/* Admin Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass-morphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-2xl">
                📱
              </div>
              <span className="text-2xl font-bold text-white">156</span>
            </div>
            <p className="text-gray-400">Total Products</p>
          </div>
          
          <div className="glass-morphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center text-2xl">
                👥
              </div>
              <span className="text-2xl font-bold text-white">892</span>
            </div>
            <p className="text-gray-400">Total Customers</p>
          </div>
          
          <div className="glass-morphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center text-2xl">
                📦
              </div>
              <span className="text-2xl font-bold text-white">345</span>
            </div>
            <p className="text-gray-400">Total Orders</p>
          </div>
          
          <div className="glass-morphism p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-2xl">
                💰
              </div>
              <span className="text-2xl font-bold text-white">$45.6K</span>
            </div>
            <p className="text-gray-400">Total Revenue</p>
          </div>
        </div>

        {/* Admin Tabs */}
        <div className="glass-morphism p-1 rounded-xl inline-flex mb-8 overflow-x-auto">
          {['dashboard', 'products', 'orders', 'customers', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg capitalize whitespace-nowrap transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Recent Orders */}
            <div className="glass-morphism p-6 rounded-xl">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-white">Recent Orders</h2>
                <button className="text-purple-400 hover:text-purple-300 transition-colors">
                  View All
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 text-gray-400 font-medium">Order ID</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Customer</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Product</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Amount</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i} className="border-b border-white/10">
                        <td className="py-3 text-white">#ORD{String(i).padStart(3, '0')}</td>
                        <td className="py-3 text-gray-300">John Doe</td>
                        <td className="py-3 text-gray-300">iPhone 15 Pro Max</td>
                        <td className="py-3 text-gray-300">$1,299</td>
                        <td className="py-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold
                            ${i === 1 ? 'bg-green-500/20 text-green-400' : ''}
                            ${i === 2 ? 'bg-yellow-500/20 text-yellow-400' : ''}
                            ${i === 3 ? 'bg-blue-500/20 text-blue-400' : ''}
                            ${i === 4 ? 'bg-purple-500/20 text-purple-400' : ''}
                            ${i === 5 ? 'bg-red-500/20 text-red-400' : ''}
                          `}>
                            {i === 1 && 'Delivered'}
                            {i === 2 && 'Processing'}
                            {i === 3 && 'Shipped'}
                            {i === 4 && 'Pending'}
                            {i === 5 && 'Cancelled'}
                          </span>
                        </td>
                        <td className="py-3">
                          <button className="text-blue-400 hover:text-blue-300 transition-colors">
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="glass-morphism p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-white mb-4">Add New Product</h3>
                <p className="text-gray-400 text-sm mb-4">Add a new mobile phone to your inventory</p>
                <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all duration-300">
                  Add Product
                </button>
              </div>
              
              <div className="glass-morphism p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-white mb-4">Manage Orders</h3>
                <p className="text-gray-400 text-sm mb-4">View and update order status</p>
                <button className="w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-pink-500 hover:to-purple-500 transition-all duration-300">
                  Manage Orders
                </button>
              </div>
              
              <div className="glass-morphism p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-white mb-4">View Reports</h3>
                <p className="text-gray-400 text-sm mb-4">Check sales and revenue reports</p>
                <button className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg font-semibold hover:from-teal-500 hover:to-green-500 transition-all duration-300">
                  View Reports
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="glass-morphism p-6 rounded-xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Product Management</h2>
              <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg font-semibold hover:from-teal-500 hover:to-green-500 transition-all duration-300">
                + Add New Product
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 text-gray-400 font-medium">ID</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Product</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Category</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Price</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Stock</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4].map((i) => (
                    <tr key={i} className="border-b border-white/10">
                      <td className="py-3 text-white">{i}</td>
                      <td className="py-3 text-gray-300">iPhone 15 Pro Max</td>
                      <td className="py-3 text-gray-300">iPhone</td>
                      <td className="py-3 text-gray-300">$1,299</td>
                      <td className="py-3">
                        <span className="text-green-400">45</span>
                      </td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <button className="text-blue-400 hover:text-blue-300 transition-colors">
                            Edit
                          </button>
                          <button className="text-red-400 hover:text-red-300 transition-colors">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="glass-morphism p-6 rounded-xl">
            <h2 className="text-xl font-bold text-white mb-4">Order Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 text-gray-400 font-medium">Order ID</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Customer</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Date</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Total</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <tr key={i} className="border-b border-white/10">
                      <td className="py-3 text-white">#ORD{String(i).padStart(3, '0')}</td>
                      <td className="py-3 text-gray-300">John Doe</td>
                      <td className="py-3 text-gray-300">2024-01-{String(i+10).padStart(2, '0')}</td>
                      <td className="py-3 text-gray-300">$1,299</td>
                      <td className="py-3">
                        <select className="bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-white text-sm">
                          <option>Pending</option>
                          <option>Processing</option>
                          <option>Shipped</option>
                          <option>Delivered</option>
                          <option>Cancelled</option>
                        </select>
                      </td>
                      <td className="py-3">
                        <button className="text-blue-400 hover:text-blue-300 transition-colors">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="glass-morphism p-6 rounded-xl">
            <h2 className="text-xl font-bold text-white mb-4">Customer Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 text-gray-400 font-medium">ID</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Name</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Email</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Phone</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Orders</th>
                    <th className="text-left py-3 text-gray-400 font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4].map((i) => (
                    <tr key={i} className="border-b border-white/10">
                      <td className="py-3 text-white">{i}</td>
                      <td className="py-3 text-gray-300">John Doe {i}</td>
                      <td className="py-3 text-gray-300">john{i}@example.com</td>
                      <td className="py-3 text-gray-300">+92 300 12345{i}7</td>
                      <td className="py-3 text-gray-300">{i+2}</td>
                      <td className="py-3 text-gray-300">2024-01-{String(i+5).padStart(2, '0')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="glass-morphism p-6 rounded-xl">
            <h2 className="text-xl font-bold text-white mb-6">Admin Settings</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Profile Settings</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Admin Name</label>
                    <input
                      type="text"
                      value="Admin User"
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Email Address</label>
                    <input
                      type="email"
                      value="admin@hafizsajidsyed.com"
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                      readOnly
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Store Settings</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Store Name</label>
                    <input
                      type="text"
                      value="Hafiz Sajid Syed Mobiles"
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Contact Email</label>
                    <input
                      type="email"
                      value="info@hafizsajidsyed.com"
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                    />
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-pink-500 hover:to-purple-500 transition-all duration-300">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}