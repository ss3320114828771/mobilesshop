'use client'
import { useState } from 'react'
import Link from 'next/link'
import { formatCurrency, formatDate } from '@/lib/utils'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { label: 'Total Orders', value: '24', icon: '🛍️', color: 'from-blue-500 to-cyan-500' },
    { label: 'Pending Orders', value: '3', icon: '⏳', color: 'from-yellow-500 to-orange-500' },
    { label: 'Completed Orders', value: '21', icon: '✅', color: 'from-green-500 to-teal-500' },
    { label: 'Total Spent', value: '$12,345', icon: '💰', color: 'from-purple-500 to-pink-500' },
  ]

  const recentOrders = [
    { id: 'ORD001', date: '2024-01-15', product: 'iPhone 15 Pro Max', amount: 1299, status: 'Delivered' },
    { id: 'ORD002', date: '2024-01-14', product: 'Samsung S24 Ultra', amount: 1199, status: 'Processing' },
    { id: 'ORD003', date: '2024-01-13', product: 'Google Pixel 8 Pro', amount: 999, status: 'Shipped' },
    { id: 'ORD004', date: '2024-01-12', product: 'OnePlus 12', amount: 899, status: 'Delivered' },
  ]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Dashboard
              </span>
            </h1>
            <p className="text-gray-400">Welcome back, Muhammad Ali!</p>
          </div>
          <Link
            href="/product"
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-pink-500 hover:to-purple-500 transition-all duration-300"
          >
            Shop New Products
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="glass-morphism p-6 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
                <span className="text-2xl font-bold text-white">{stat.value}</span>
              </div>
              <p className="text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="glass-morphism p-1 rounded-xl inline-flex mb-8">
          {['overview', 'orders', 'wishlist', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg capitalize transition-all duration-300 ${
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
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Recent Orders */}
            <div className="glass-morphism p-6 rounded-xl">
              <h2 className="text-xl font-bold text-white mb-4">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 text-gray-400 font-medium">Order ID</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Date</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Product</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Amount</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-white/10">
                        <td className="py-3 text-white">{order.id}</td>
                        <td className="py-3 text-gray-300">{formatDate(new Date(order.date))}</td>
                        <td className="py-3 text-gray-300">{order.product}</td>
                        <td className="py-3 text-gray-300">{formatCurrency(order.amount)}</td>
                        <td className="py-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold
                            ${order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' : ''}
                            ${order.status === 'Processing' ? 'bg-yellow-500/20 text-yellow-400' : ''}
                            ${order.status === 'Shipped' ? 'bg-blue-500/20 text-blue-400' : ''}
                          `}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="glass-morphism p-6 rounded-xl">
              <h2 className="text-xl font-bold text-white mb-4">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">Order #ORD001 delivered</p>
                    <p className="text-gray-400 text-sm">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">Order #ORD002 is being processed</p>
                    <p className="text-gray-400 text-sm">5 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="glass-morphism p-6 rounded-xl">
            <h2 className="text-xl font-bold text-white mb-4">All Orders</h2>
            <p className="text-gray-400">Your complete order history will appear here.</p>
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div className="glass-morphism p-6 rounded-xl">
            <h2 className="text-xl font-bold text-white mb-4">Wishlist</h2>
            <p className="text-gray-400">Your saved items will appear here.</p>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="glass-morphism p-6 rounded-xl">
            <h2 className="text-xl font-bold text-white mb-4">Account Settings</h2>
            <p className="text-gray-400">Manage your account preferences here.</p>
          </div>
        )}
      </div>
    </div>
  )
}