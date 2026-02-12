import Image from 'next/image'
import Link from 'next/link'

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Hafiz Sajid Syed',
      position: 'Founder & CEO',
      experience: '15+ years',
      image: '/n1.jpeg'
    },
    {
      name: 'Muhammad Ali',
      position: 'Sales Manager',
      experience: '10+ years',
      image: '/n2.jpeg'
    },
    {
      name: 'Ahmed Khan',
      position: 'Technical Lead',
      experience: '12+ years',
      image: '/n3.jpeg'
    },
    {
      name: 'Fatima Zaidi',
      position: 'Customer Relations',
      experience: '8+ years',
      image: '/n4.jpeg'
    }
  ]

  const achievements = [
    { value: '5000+', label: 'Happy Customers', icon: '😊', color: 'from-green-500 to-teal-500' },
    { value: '13+', label: 'Years Experience', icon: '⭐', color: 'from-yellow-500 to-orange-500' },
    { value: '1000+', label: 'Phones Sold', icon: '📱', color: 'from-blue-500 to-cyan-500' },
    { value: '50+', label: 'Brands Available', icon: '🏷️', color: 'from-purple-500 to-pink-500' },
  ]

  const values = [
    {
      title: 'Quality Assurance',
      description: 'Every phone undergoes rigorous testing to ensure authenticity and quality.',
      icon: '✅',
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Best Prices',
      description: 'We offer competitive prices without compromising on quality.',
      icon: '💰',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Customer First',
      description: 'Your satisfaction is our top priority. We go the extra mile for you.',
      icon: '❤️',
      color: 'from-red-500 to-pink-500'
    },
    {
      title: 'Expert Support',
      description: 'Our team of experts is always here to help you choose the right device.',
      icon: '👨‍💻',
      color: 'from-blue-500 to-cyan-500'
    }
  ]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              About Us
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-pink-500 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Your Trusted Mobile Phone Partner Since 2010
          </p>
        </div>

        {/* Hero Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></span>
              <span className="text-white text-sm">Our Story</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              From Small Shop to{' '}
              <span className="bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
                City's Favorite
              </span>
            </h2>
            
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Hafiz Sajid Syed Mobile Sale & Purchase started as a small mobile repair shop in 
                2010 with just one employee and a passion for technology. Today, we've grown into 
                one of the city's most trusted destinations for premium mobile phones, offering 
                both new and certified pre-owned devices at competitive prices.
              </p>
              <p>
                Our journey from a 100 sq. ft. shop to a multi-branch operation spanning across 
                the city is a testament to our commitment to quality, authenticity, and customer 
                satisfaction. We don't just sell phones; we build lasting relationships with our 
                customers.
              </p>
              <p>
                Every device we sell undergoes rigorous testing and comes with our signature 
                warranty. Our team of expert technicians ensures that you get nothing less than 
                perfect when you choose us.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-white">100% Genuine Products</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-white">Lifetime Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-white">Certified Technicians</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[500px] rounded-2xl overflow-hidden transform rotate-3d hover:rotate-0 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-pink-600/30 z-10"></div>
              <Image
                src="/n1.jpeg"
                alt="Our Store"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 glass-morphism p-4 rounded-xl z-20 animate-float">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl">🏆</span>
                </div>
                <div>
                  <p className="text-white font-bold">13+ Years</p>
                  <p className="text-gray-300 text-sm">of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Our Achievements
              </span>
            </h2>
            <p className="text-gray-400">Numbers that speak for themselves</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="glass-morphism p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-500 group"
              >
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${achievement.color} rounded-full flex items-center justify-center text-2xl group-hover:rotate-12 transition-transform duration-300`}>
                  {achievement.icon}
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
                  {achievement.value}
                </div>
                <p className="text-gray-400">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="glass-morphism p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To provide authentic mobile phones at the best prices with exceptional customer service. 
                We aim to make premium technology accessible to everyone while maintaining the highest 
                standards of quality and transparency.
              </p>
            </div>
          </div>

          <div className="glass-morphism p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To become Pakistan's most trusted mobile phone retailer, recognized for integrity, 
                expertise, and customer-centric approach. We envision a future where buying a phone 
                is an experience, not just a transaction.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Our Core Values
              </span>
            </h2>
            <p className="text-gray-400">The principles that guide us every day</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="glass-morphism p-6 rounded-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 group"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Meet Our Team
              </span>
            </h2>
            <p className="text-gray-400">The experts behind your mobile experience</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="glass-morphism rounded-2xl overflow-hidden group transform hover:scale-105 transition-all duration-500"
              >
                <div className="relative h-64">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <h3 className="text-white font-bold text-xl">{member.name}</h3>
                    <p className="text-gray-300 text-sm">{member.position}</p>
                  </div>
                </div>
                <div className="p-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Experience</span>
                    <span className="text-white font-semibold">{member.experience}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 opacity-90"></div>
          <div className="absolute inset-0 bg-grid opacity-20"></div>
          <div className="relative py-16 px-8 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Find Your Perfect Phone?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Visit our store today or browse our collection online
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/product"
                className="px-8 py-4 bg-white text-purple-600 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Browse Products
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-white text-white rounded-xl font-bold hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                Contact Us
              </Link>
            </div>
            
            {/* Stats Bar */}
            <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-white/80 text-sm">Customer Support</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">7 Days</div>
                <div className="text-white/80 text-sm">Return Policy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">1 Year</div>
                <div className="text-white/80 text-sm">Warranty</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">Free</div>
                <div className="text-white/80 text-sm">Diagnostics</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}