'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3)
    }, 5000)
    return () => clearInterval(timer)
  }, [mounted])

  // Fixed bubbles array - no random values
  const bubbles = [
    { w: 250, h: 250, l: 5, t: 10, d: 14 },
    { w: 180, h: 180, l: 15, t: 40, d: 16 },
    { w: 120, h: 120, l: 75, t: 20, d: 18 },
    { w: 200, h: 200, l: 85, t: 70, d: 15 },
    { w: 90, h: 90, l: 25, t: 80, d: 17 },
    { w: 150, h: 150, l: 45, t: 55, d: 19 },
    { w: 70, h: 70, l: 60, t: 35, d: 13 },
    { w: 110, h: 110, l: 95, t: 85, d: 16 },
    { w: 130, h: 130, l: 35, t: 15, d: 14 },
    { w: 85, h: 85, l: 50, t: 65, d: 15 },
    { w: 200, h: 200, l: 45, t: 25, d: 17 },
    { w: 140, h: 140, l: 70, t: 50, d: 18 },
  ]

  const heroSlides = [
    { title: "Premium Mobiles", subtitle: "Latest Models Available", color: "from-pink-500 to-rose-500" },
    { title: "Best Deals", subtitle: "Up to 50% Off", color: "from-purple-500 to-indigo-500" },
    { title: "Trade In", subtitle: "Sell Your Old Phone", color: "from-blue-500 to-cyan-500" }
  ]

  // Don't render anything until mounted
  if (!mounted) {
    return <div className="min-h-screen bg-black" />
  }

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      {/* Hero Section */}
      <section className="relative h-[600px] sm:h-[700px] md:h-[800px] overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 bg-[length:400%_400%] animate-gradient" />
          <div className="absolute inset-0 bg-grid opacity-20" />
          
          {/* Floating Bubbles - Fixed Values */}
          {bubbles.map((bubble, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/10 backdrop-blur-sm"
              style={{
                width: bubble.w + 'px',
                height: bubble.h + 'px',
                left: bubble.l + '%',
                top: bubble.t + '%',
                animation: `float ${bubble.d}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center">
          <div className="space-y-6 sm:space-y-8">
            {/* Animated Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 animate-pulse-glow">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2" />
              <span className="text-white text-sm sm:text-base">Hafiz Sajid Syed Mobile Shop</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
              <span className="block text-white mb-2">Premium Mobile</span>
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
                Sale & Purchase
              </span>
            </h1>

            {/* Rotating Subtitle */}
            <div className="relative h-20 sm:h-24">
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-x-0 transition-all duration-1000 transform ${
                    index === currentSlide
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 -translate-y-10'
                  }`}
                >
                  <p className={`text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r ${slide.color} bg-clip-text text-transparent`}>
                    {slide.title}
                  </p>
                  <p className="text-lg sm:text-xl md:text-2xl text-white/80 mt-2">
                    {slide.subtitle}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link
                href="/product"
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-pink-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105"
              >
                Shop Now
              </Link>
              <button className="px-8 py-4 border-2 border-white/50 text-white rounded-xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 backdrop-blur-lg">
                Sell Your Phone
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Featured Products
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-pink-500 mx-auto" />
          </div>

          {/* Products Grid - Simple Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="glass-morphism rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500">
                <div className="relative h-48 w-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 opacity-20" />
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <span className="text-white text-4xl">📱</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-bold text-lg mb-2">iPhone 15 Pro Max</h3>
                  <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-4">
                    $1,299
                  </p>
                  <div className="flex gap-2">
                    <Link href="/product/1" className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-semibold text-center">
                      View
                    </Link>
                    <button className="flex-1 px-4 py-2 glass-morphism border border-white/30 text-white rounded-lg text-sm font-semibold">
                      Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/product"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-pink-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105"
            >
              <span>View All Products</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-transparent to-purple-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-morphism p-6 rounded-2xl text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Best Prices</h3>
              <p className="text-gray-400">Competitive prices on all models</p>
            </div>
            <div className="glass-morphism p-6 rounded-2xl text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-5m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Genuine Products</h3>
              <p className="text-gray-400">100% original & authentic</p>
            </div>
            <div className="glass-morphism p-6 rounded-2xl text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Free Delivery</h3>
              <p className="text-gray-400">Free shipping on orders $500+</p>
            </div>
            <div className="glass-morphism p-6 rounded-2xl text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-400 to-pink-500 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Secure Payment</h3>
              <p className="text-gray-400">100% secure transactions</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}