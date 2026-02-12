'use client'
import { ReactNode } from 'react'

interface GradientButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  className?: string
}

const GradientButton = ({ children, onClick, href, className = '' }: GradientButtonProps) => {
  const ButtonContent = (
    <div className={`relative group cursor-pointer overflow-hidden rounded-xl ${className}`}>
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-gradient bg-[length:200%_200%]"></div>
      
      {/* Shimmer Effect */}
      <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000"></div>
      
      {/* Content */}
      <div className="relative px-6 py-3 flex items-center justify-center space-x-2">
        <span className="text-white font-semibold text-sm sm:text-base">{children}</span>
        <svg 
          className="w-4 h-4 sm:w-5 sm:h-5 text-white transform group-hover:translate-x-1 transition-transform duration-300" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
        </svg>
      </div>
      
      {/* Border Animation */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/50 rounded-xl transition-all duration-300"></div>
    </div>
  )

  if (href) {
    return (
      <a href={href} className="block">
        {ButtonContent}
      </a>
    )
  }

  return (
    <div onClick={onClick}>
      {ButtonContent}
    </div>
  )
}

export default GradientButton