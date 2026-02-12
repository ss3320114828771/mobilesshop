'use client'
import Image from 'next/image'
import Link from 'next/link'

interface ProductCardProps {
  id: number
  name: string
  price: string
  image: string
  rating?: number
}

const ProductCard = ({ id, name, price, image, rating = 4.5 }: ProductCardProps) => {
  return (
    <div className="group relative glass-morphism rounded-2xl overflow-hidden transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20">
      {/* Gradient Border Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative p-4 sm:p-6">
        {/* Image Container */}
        <div className="relative w-full h-40 sm:h-48 md:h-56 mb-4 overflow-hidden rounded-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
          <Image
            src={`/${image}`}
            alt={name}
            fill
            className="object-cover transform group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
          />
          
          {/* Badge */}
          <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold transform -rotate-12 group-hover:rotate-0 transition-transform duration-300">
            Sale!
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="text-white font-bold text-base sm:text-lg md:text-xl truncate group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-yellow-500">
            {name}
          </h3>
          
          <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            {price}
          </p>
          
          {/* Rating */}
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                  i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-400'
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-gray-300 text-xs sm:text-sm ml-2">({rating})</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <Link
              href={`/product/${id}`}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center rounded-lg text-sm sm:text-base font-semibold hover:from-purple-600 hover:to-blue-500 transition-all duration-300 transform hover:scale-105"
            >
              View Details
            </Link>
            <button className="flex-1 px-4 py-2 glass-morphism border border-white/30 text-white rounded-lg text-sm sm:text-base font-semibold hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard