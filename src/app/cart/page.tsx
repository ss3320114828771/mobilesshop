'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { formatCurrency } from '@/lib/utils'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  storage?: string
  color?: string
  condition?: string
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { 
      id: 1, 
      name: "iPhone 15 Pro Max", 
      price: 1299, 
      quantity: 1, 
      image: "n1.jpeg",
      storage: "256GB",
      color: "Natural Titanium",
      condition: "New"
    },
    { 
      id: 2, 
      name: "Samsung S24 Ultra", 
      price: 1199, 
      quantity: 1, 
      image: "n2.jpeg",
      storage: "512GB",
      color: "Titanium Violet",
      condition: "New"
    },
  ])

  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id))
  }

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'SAVE10') {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoError('Invalid promo code')
      setPromoApplied(false)
    }
  }

  const clearCart = () => {
    setCartItems([])
    setPromoApplied(false)
    setPromoCode('')
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = promoApplied ? subtotal * 0.1 : 0
  const tax = (subtotal - discount) * 0.1
  const shipping = subtotal > 500 ? 0 : 15
  const total = subtotal - discount + tax + shipping

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="max-w-md w-full px-4">
          <div className="glass-morphism p-8 sm:p-12 rounded-2xl text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Your Cart is Empty
            </h2>
            <p className="text-gray-400 mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>
            <div className="space-y-3">
              <Link
                href="/product"
                className="block w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-pink-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105"
              >
                Continue Shopping
              </Link>
              <Link
                href="/product"
                className="block w-full px-6 py-3 glass-morphism border border-white/30 text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
              >
                View Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
              <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Shopping Cart
              </span>
            </h1>
            <p className="text-gray-400">
              You have {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          <button
            onClick={clearCart}
            className="px-4 py-2 text-sm text-red-400 hover:text-red-300 border border-red-400/30 rounded-lg hover:bg-red-400/10 transition-all duration-300"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="glass-morphism p-4 sm:p-6 rounded-xl hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 group"
              >
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  {/* Product Image */}
                  <div className="relative w-full sm:w-28 h-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                    <Image
                      src={`/${item.image}`}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    />
                    {item.condition === 'New' && (
                      <span className="absolute top-2 left-2 bg-gradient-to-r from-green-500 to-teal-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        New
                      </span>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col sm:flex-row justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="text-white font-bold text-lg sm:text-xl group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-yellow-500 transition-all duration-300">
                        {item.name}
                      </h3>
                      
                      <div className="flex flex-wrap gap-2">
                        {item.storage && (
                          <span className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300">
                            {item.storage}
                          </span>
                        )}
                        {item.color && (
                          <span className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300">
                            {item.color}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                          {formatCurrency(item.price)}
                        </span>
                      </div>
                    </div>

                    {/* Quantity and Remove */}
                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4">
                      <div className="flex items-center border border-white/20 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1.5 text-white hover:bg-white/10 transition-colors rounded-l-lg"
                          aria-label="Decrease quantity"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path>
                          </svg>
                        </button>
                        <span className="px-4 py-1.5 text-white border-x border-white/20 font-medium min-w-[40px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1.5 text-white hover:bg-white/10 transition-colors rounded-r-lg"
                          aria-label="Increase quantity"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                          </svg>
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-400 hover:text-red-300 transition-colors p-2 hover:bg-red-400/10 rounded-lg"
                        aria-label="Remove item"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Price Summary for Mobile */}
                <div className="sm:hidden mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-gray-400">Total:</span>
                  <span className="text-white font-bold text-xl">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}

            {/* Continue Shopping Link */}
            <div className="mt-6">
              <Link
                href="/product"
                className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors group"
              >
                <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                </svg>
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass-morphism p-6 rounded-xl sticky top-24">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                Order Summary
              </h2>

              {/* Promo Code */}
              <div className="mb-6">
                <label htmlFor="promo" className="block text-gray-400 text-sm mb-2">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="promo"
                    value={promoCode}
                    onChange={(e) => {
                      setPromoCode(e.target.value)
                      setPromoError('')
                    }}
                    placeholder="Enter code"
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  <button
                    onClick={applyPromoCode}
                    disabled={!promoCode}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-pink-500 hover:to-purple-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="mt-2 text-sm text-red-400">{promoError}</p>
                )}
                {promoApplied && (
                  <p className="mt-2 text-sm text-green-400 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    10% discount applied!
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 text-gray-300 border-b border-white/20 pb-6 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">{formatCurrency(subtotal)}</span>
                </div>
                
                {promoApplied && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount (10%)</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span>Tax (10%)</span>
                  <span className="text-white font-medium">{formatCurrency(tax)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-green-400">Free</span>
                  ) : (
                    <span className="text-white font-medium">{formatCurrency(shipping)}</span>
                  )}
                </div>

                {subtotal < 500 && (
                  <p className="text-xs text-gray-400 flex items-center mt-2">
                    <svg className="w-4 h-4 mr-1 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Add {formatCurrency(500 - subtotal)} more for free shipping
                  </p>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-white font-bold text-lg">Total</span>
                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
                    {formatCurrency(total)}
                  </span>
                  <p className="text-xs text-gray-400 mt-1">Including all taxes</p>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => setIsCheckingOut(true)}
                className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-bold text-lg hover:from-blue-500 hover:to-green-500 transition-all duration-300 transform hover:scale-105 mb-3"
              >
                Proceed to Checkout
              </button>

              {/* Payment Icons */}
              <div className="flex justify-center gap-3 mt-4">
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-white text-xs">
                  Visa
                </div>
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-white text-xs">
                  MC
                </div>
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-white text-xs">
                  Amex
                </div>
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-white text-xs">
                  PayPal
                </div>
              </div>

              {/* Secure Checkout Message */}
              <div className="flex items-center justify-center gap-2 mt-4 text-gray-400 text-xs">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
                <span>Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* You Might Also Like Section */}
        <div className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
              You Might Also Like
            </span>
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4].map((item) => (
              <Link
                key={item}
                href="/product"
                className="glass-morphism p-4 rounded-xl text-center group hover:scale-105 transition-all duration-500"
              >
                <div className="relative w-full h-24 sm:h-32 mb-3 rounded-lg overflow-hidden">
                  <Image
                    src={`/n${item}.jpeg`}
                    alt={`Product ${item}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <h3 className="text-white font-semibold text-sm sm:text-base mb-1">
                  iPhone 15 Pro
                </h3>
                <p className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 font-bold text-sm sm:text-base">
                  {formatCurrency(999 + item * 100)}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Checkout Modal */}
        {isCheckingOut && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="glass-morphism max-w-md w-full p-8 rounded-2xl relative">
              <button
                onClick={() => setIsCheckingOut(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">
                  Checkout Simulated
                </h3>
                
                <p className="text-gray-400 mb-6">
                  This is a demo checkout. In a real application, this would connect to a payment gateway.
                </p>
                
                <div className="space-y-3">
                  <button
                    onClick={() => setIsCheckingOut(false)}
                    className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-pink-500 hover:to-purple-500 transition-all duration-300"
                  >
                    Continue Shopping
                  </button>
                  
                  <button
                    onClick={() => {
                      setIsCheckingOut(false)
                      clearCart()
                    }}
                    className="w-full px-6 py-3 glass-morphism border border-white/30 text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
                  >
                    Simulate Purchase
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}