'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function ProductPage() {
  const [category, setCategory] = useState('all')

  const products = [
    { id: 1, name: "iPhone 15 Pro Max", price: 1299, image: "n1.jpeg", category: 'iphone' },
    { id: 2, name: "iPhone 15 Pro", price: 1099, image: "n1.jpeg", category: 'iphone' },
    { id: 3, name: "Samsung S24 Ultra", price: 1199, image: "n2.jpeg", category: 'samsung' },
    { id: 4, name: "Samsung S24 Plus", price: 999, image: "n2.jpeg", category: 'samsung' },
    { id: 5, name: "Google Pixel 8 Pro", price: 999, image: "n3.jpeg", category: 'google' },
    { id: 6, name: "Google Pixel 8", price: 699, image: "n3.jpeg", category: 'google' },
    { id: 7, name: "OnePlus 12", price: 899, image: "n4.jpeg", category: 'oneplus' },
    { id: 8, name: "OnePlus 12R", price: 599, image: "n4.jpeg", category: 'oneplus' },
    { id: 9, name: "Xiaomi 14 Ultra", price: 1099, image: "n5.jpeg", category: 'xiaomi' },
    { id: 10, name: "Xiaomi 14", price: 799, image: "n5.jpeg", category: 'xiaomi' },
  ]

  const filteredProducts = category === 'all' 
    ? products 
    : products.filter(p => p.category === category)

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Our Products
          </h1>
          <p className="text-gray-400">
            Browse our latest collection of smartphones
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <button
            onClick={() => setCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === 'all' 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setCategory('iphone')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === 'iphone' 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            iPhone
          </button>
          <button
            onClick={() => setCategory('samsung')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === 'samsung' 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            Samsung
          </button>
          <button
            onClick={() => setCategory('google')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === 'google' 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            Google
          </button>
          <button
            onClick={() => setCategory('oneplus')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === 'oneplus' 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            OnePlus
          </button>
          <button
            onClick={() => setCategory('xiaomi')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === 'xiaomi' 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            Xiaomi
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-gray-900 rounded-xl overflow-hidden hover:shadow-xl transition-shadow">
              {/* Image Container */}
              <div className="relative h-48 w-full bg-gray-800">
                <Image
                  src={`/${product.image}`}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-lg mb-2 line-clamp-1">
                  {product.name}
                </h3>
                
                <p className="text-2xl font-bold text-green-400 mb-4">
                  ${product.price}
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                  <Link
                    href={`/product/${product.id}`}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors text-center"
                  >
                    View Details
                  </Link>
                  <button
                    className="flex-1 px-4 py-2 bg-gray-800 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}