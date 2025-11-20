import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Truck, Zap, Fuel, Shield, TrendingUp, Star, CheckCircle } from 'lucide-react'
import { tataVehicles, getPopularVehicles, getCategories } from '../data/tataVehicles'

const Home = () => {
  const popularVehicles = getPopularVehicles().slice(0, 6)
  const categories = getCategories()
  const videoRef = useRef<HTMLVideoElement>(null)

  const categoryInfo: { [key: string]: { name: string; icon: any; description: string } } = {
    ace: {
      name: 'Ace Series',
      icon: Truck,
      description: 'Compact and efficient mini-trucks for urban transportation',
    },
    intra: {
      name: 'Intra Series',
      icon: Truck,
      description: 'Mid-size pickup trucks with enhanced payload capacity',
    },
    yodha: {
      name: 'Yodha Series',
      icon: Truck,
      description: 'Robust pickup trucks for heavy-duty commercial applications',
    },
    ev: {
      name: 'Electric Vehicles',
      icon: Zap,
      description: 'Sustainable electric vehicles for eco-friendly transportation',
    },
  }

  const features = [
    {
      icon: Shield,
      title: 'Reliable Quality',
      description: 'Built with Tata\'s legendary reliability and durability',
    },
    {
      icon: Fuel,
      title: 'Fuel Efficient',
      description: 'Optimized engines for maximum fuel economy and performance',
    },
    {
      icon: TrendingUp,
      title: 'Advanced Technology',
      description: 'Latest features and technology for superior performance',
    },
    {
      icon: CheckCircle,
      title: 'Warranty & Support',
      description: 'Comprehensive warranty and excellent after-sales service',
    },
  ]

  return (
    <div style={{ margin: 0, padding: 0, overflow: 'hidden' }}>
      {/* Hero Section - ONLY Video, Mobile Optimized */}
      <video
        ref={videoRef}
        src="/videos/videoplayback.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-screen object-cover"
        style={{
          objectPosition: 'center',
          display: 'block',
          margin: 0,
          padding: 0,
          border: 'none',
          outline: 'none',
          backgroundColor: '#000000',
          background: '#000000',
          minHeight: '100dvh', // Dynamic viewport height for mobile
        }}
        preload="auto"
      >
        Your browser does not support the video tag.
      </video>
      
      <div style={{ background: 'transparent' }}>

      {/* Stats Section - Premium Design, Mobile Optimized */}
      <section className="py-8 sm:py-12 md:py-16 bg-gray-900">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8 text-center border border-gray-700/50 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105 active:scale-95">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black mb-2 sm:mb-3 text-white">{tataVehicles.length}+</div>
              <div className="text-gray-300 font-medium uppercase tracking-wide text-xs sm:text-sm leading-tight">Vehicle Models</div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8 text-center border border-gray-700/50 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105 active:scale-95">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black mb-2 sm:mb-3 text-white">30+</div>
              <div className="text-gray-300 font-medium uppercase tracking-wide text-xs sm:text-sm leading-tight">Years Experience</div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8 text-center border border-gray-700/50 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105 active:scale-95">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black mb-2 sm:mb-3 text-white">50K+</div>
              <div className="text-gray-300 font-medium uppercase tracking-wide text-xs sm:text-sm leading-tight">Happy Customers</div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8 text-center border border-gray-700/50 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105 active:scale-95">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black mb-2 sm:mb-3 text-white">100+</div>
              <div className="text-gray-300 font-medium uppercase tracking-wide text-xs sm:text-sm leading-tight">Service Centers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-900">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
        }}></div>
        
        <div className="container mx-auto px-4 py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fadeIn">
              Premium Commercial
              <span className="block text-primary-200">Vehicles</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 animate-fadeIn">
              Drive your business forward with Tata's trusted range of commercial vehicles
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeIn">
              <Link
                to="/vehicles"
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center space-x-2"
              >
                <span>Explore Vehicles</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="container mx-auto px-4 pb-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center border border-white/20">
              <div className="text-4xl font-bold mb-2">{tataVehicles.length}+</div>
              <div className="text-primary-200">Vehicle Models</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center border border-white/20">
              <div className="text-4xl font-bold mb-2">30+</div>
              <div className="text-primary-200">Years Experience</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center border border-white/20">
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-primary-200">Happy Customers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center border border-white/20">
              <div className="text-4xl font-bold mb-2">100+</div>
              <div className="text-primary-200">Service Centers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Premium Design, Mobile Optimized */}
      <section className="py-12 sm:py-16 md:py-20 premium-gradient">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6 tracking-tight px-2">Why Choose Tata Commercial?</h2>
            <div className="w-20 sm:w-24 h-1 bg-red-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light px-4">
              Experience excellence in every mile with our premium commercial vehicles
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-800/60 backdrop-blur-sm p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border border-gray-700/50 hover:border-red-500/50 group"
              >
                <div className="bg-red-600/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-colors">
                  <feature.icon className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-gray-300 font-light leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section - Premium Design, Mobile Optimized */}
      <section className="py-12 sm:py-16 md:py-20 bg-black">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6 tracking-tight px-2">Our Vehicle Categories</h2>
            <div className="w-20 sm:w-24 h-1 bg-red-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light px-4">
              Explore our comprehensive range of premium commercial vehicles
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
            {categories.map((category) => {
              const info = categoryInfo[category]
              if (!info) return null
              const Icon = info.icon
              return (
                <Link
                  key={category}
                  to={`/vehicles?category=${category}`}
                  className="group bg-gray-900/80 backdrop-blur-sm p-10 rounded-xl hover:bg-gray-800/90 transition-all duration-300 transform hover:-translate-y-3 hover:shadow-2xl border border-gray-700/50 hover:border-red-500/50"
                >
                  <div className="bg-red-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-700 transition-all duration-300 group-hover:scale-110 shadow-lg">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{info.name}</h3>
                  <p className="text-gray-300 mb-6 font-light leading-relaxed">{info.description}</p>
                  <div className="flex items-center text-red-500 font-semibold group-hover:text-red-400 uppercase tracking-wide text-sm">
                    <span>Explore</span>
                    <ArrowRight className="h-5 w-5 ml-2 transform group-hover:translate-x-2 transition-transform" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Popular Vehicles Section - Premium Design, Mobile Optimized */}
      <section className="py-12 sm:py-16 md:py-20 premium-gradient text-white">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 tracking-tight px-2">Popular Vehicles</h2>
            <div className="w-20 sm:w-24 h-1 bg-red-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light px-4">
              Check out our most popular commercial vehicles
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {popularVehicles.map((vehicle) => (
              <Link
                key={vehicle.id}
                to={`/vehicles/${vehicle.id}`}
                className="group bg-gray-800/60 backdrop-blur-sm rounded-xl overflow-hidden hover:bg-gray-800/80 transition-all duration-300 transform hover:-translate-y-3 hover:shadow-2xl border border-gray-700/50 hover:border-red-500/50"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={vehicle.images[0] || '/placeholder-vehicle.jpg'}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder-vehicle.jpg'
                    }}
                  />
                  {vehicle.popular && (
                    <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                      <Star className="h-4 w-4 fill-current mr-1" />
                      Popular
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{vehicle.name}</h3>
                  <p className="text-gray-300 mb-4 line-clamp-2">{vehicle.description}</p>
                  <div className="flex items-center text-primary-300 font-semibold group-hover:text-primary-200">
                    <span>View Details</span>
                    <ArrowRight className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/vehicles"
              className="inline-flex items-center bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>View All Vehicles</span>
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section - Premium Design */}
      <section className="py-24 bg-black text-white border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Drive Your Business Forward?</h2>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
              Get in touch with us today to find the perfect commercial vehicle for your needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                Contact Us Now
              </Link>
              <Link
                to="/vehicles"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300"
              >
                Browse Vehicles
              </Link>
            </div>
        </div>
      </section>
      </div>
    </div>
  )
}

export default Home

