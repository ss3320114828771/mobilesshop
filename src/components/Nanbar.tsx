'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/product' },
    { name: 'Cart', path: '/cart' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Directions', path: '/directions' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Admin', path: '/admin' },
  ]

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className="glass-morphism mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 group">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 rounded-xl rotate-3d flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 pulse-glow">
                <span className="text-white text-xl sm:text-2xl font-bold">HS</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-white font-bold text-sm sm:text-xl rainbow-text">
                  Hafiz Sajid Syed
                </h1>
                <p className="text-[8px] sm:text-xs text-gray-300">Mobile Sale & Purchase</p>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="px-3 py-2 rounded-lg text-white hover:text-yellow-300 transition-all duration-300 relative group animated-underline"
              >
                {item.name}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-yellow-400 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-white hover:bg-white/20 focus:outline-none transition-all duration-300 transform hover:scale-110"
            >
              <div className="relative w-6 h-6">
                <span className={`absolute h-0.5 w-6 bg-white transform transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2.5' : '-translate-y-2'}`}></span>
                <span className={`absolute h-0.5 w-6 bg-white transform transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`absolute h-0.5 w-6 bg-white transform transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2.5' : 'translate-y-2'}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 py-4' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 text-center text-white bg-white/10 backdrop-blur-lg rounded-xl hover:bg-gradient-to-r hover:from-pink-500 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 border border-white/20"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar