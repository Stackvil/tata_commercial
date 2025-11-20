import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Truck, Filter, Grid, List, ArrowRight, Star } from 'lucide-react'
import { tataVehicles, getCategories } from '../data/tataVehicles'
import type { Vehicle } from '../data/tataVehicles'

const Vehicles = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('category') || 'all'
  )
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const categories = getCategories()

  const filteredVehicles =
    selectedCategory === 'all'
      ? tataVehicles
      : tataVehicles.filter((v) => v.category === selectedCategory)

  const categoryNames: { [key: string]: string } = {
    ace: 'Ace Series',
    intra: 'Intra Series',
    yodha: 'Yodha Series',
    ev: 'Electric Vehicles',
    all: 'All Vehicles',
  }

  useEffect(() => {
    if (selectedCategory !== 'all') {
      setSearchParams({ category: selectedCategory })
    } else {
      setSearchParams({})
    }
  }, [selectedCategory, setSearchParams])

  return (
    <div className="min-h-screen premium-gradient">
      {/* Header - Premium Design, Mobile Optimized */}
      <section className="bg-black text-white py-12 sm:py-16 md:py-20 border-b border-gray-800">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 tracking-tight px-2">Our Vehicle Collection</h1>
          <div className="w-20 sm:w-24 h-1 bg-red-500 mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl font-light leading-relaxed px-2">
            Explore our comprehensive range of premium Tata commercial vehicles designed for every business
            need
          </p>
        </div>
      </section>

      {/* Filters and Controls - Premium Design, Mobile Optimized */}
      <section className="bg-black/95 backdrop-blur-md shadow-xl sticky top-[60px] sm:top-20 z-40 border-b border-gray-800">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4">
            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 -mx-3 sm:mx-0 px-3 sm:px-0">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-5 py-2.5 rounded-lg font-semibold transition-all duration-300 uppercase tracking-wide text-sm ${
                  selectedCategory === 'all'
                    ? 'bg-red-600 text-white shadow-lg shadow-red-500/50'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                }`}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-lg font-semibold transition-all duration-300 uppercase tracking-wide text-sm ${
                    selectedCategory === category
                      ? 'bg-red-600 text-white shadow-lg shadow-red-500/50'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                  }`}
                >
                  {categoryNames[category] || category}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 bg-gray-800 rounded-lg p-1 border border-gray-700">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-all duration-300 ${
                  viewMode === 'grid' ? 'bg-red-600 shadow-md text-white' : 'text-gray-400 hover:text-white'
                }`}
                aria-label="Grid view"
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-all duration-300 ${
                  viewMode === 'list' ? 'bg-red-600 shadow-md text-white' : 'text-gray-400 hover:text-white'
                }`}
                aria-label="List view"
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Grid/List - Premium Design, Mobile Optimized */}
      <section className="container mx-auto px-3 sm:px-4 lg:px-6 py-8 sm:py-12 md:py-16 premium-gradient">
        <div className="mb-6 sm:mb-8 md:mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border-b border-gray-800 pb-4 sm:pb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight mb-1 sm:mb-2">
              {categoryNames[selectedCategory] || 'All Vehicles'}
            </h2>
            <p className="text-gray-400 font-light uppercase tracking-wide text-xs sm:text-sm">
              {filteredVehicles.length} vehicle{filteredVehicles.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        {filteredVehicles.length === 0 ? (
          <div className="text-center py-20">
            <Truck className="h-24 w-24 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No vehicles found</h3>
            <p className="text-gray-400">Try selecting a different category</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleListItem key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

const VehicleCard = ({ vehicle }: { vehicle: Vehicle }) => {
  return (
    <Link
      to={`/vehicles/${vehicle.id}`}
      className="group bg-gray-800/60 backdrop-blur-sm rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border border-gray-700/50 hover:border-red-500/50"
    >
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <img
          src={vehicle.images[0] || '/placeholder-vehicle.jpg'}
          alt={vehicle.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder-vehicle.jpg'
          }}
        />
        {vehicle.popular && (
          <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold flex items-center shadow-lg">
            <Star className="h-4 w-4 fill-current mr-1" />
            Popular
          </div>
        )}
        <div className="absolute bottom-4 left-4 bg-red-600 text-white px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide shadow-lg">
          {vehicle.category.toUpperCase()}
        </div>
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-black text-white mb-3 group-hover:text-red-400 transition-colors tracking-tight">
          {vehicle.name}
        </h3>
        <p className="text-gray-300 mb-6 line-clamp-2 font-light leading-relaxed">{vehicle.description}</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {vehicle.features.slice(0, 3).map((feature, index) => (
            <span
              key={index}
              className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded-full text-xs font-medium border border-gray-600/50"
            >
              {feature}
            </span>
          ))}
          {vehicle.features.length > 3 && (
            <span className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded-full text-xs font-medium border border-gray-600/50">
              +{vehicle.features.length - 3} more
            </span>
          )}
        </div>
        <div className="flex items-center text-red-500 font-bold group-hover:text-red-400 uppercase tracking-wide text-sm">
          <span>View Details</span>
          <ArrowRight className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  )
}

const VehicleListItem = ({ vehicle }: { vehicle: Vehicle }) => {
  return (
    <Link
      to={`/vehicles/${vehicle.id}`}
      className="group bg-gray-800/60 backdrop-blur-sm rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row border border-gray-700/50 hover:border-red-500/50"
    >
      <div className="relative md:w-80 h-64 md:h-auto overflow-hidden bg-gray-100 flex-shrink-0">
        <img
          src={vehicle.images[0] || '/placeholder-vehicle.jpg'}
          alt={vehicle.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder-vehicle.jpg'
          }}
        />
        {vehicle.popular && (
          <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold flex items-center shadow-lg">
            <Star className="h-4 w-4 fill-current mr-1" />
            Popular
          </div>
        )}
      </div>
      <div className="flex-1 p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-2xl font-black text-white mb-1 group-hover:text-red-400 transition-colors tracking-tight">
              {vehicle.name}
            </h3>
            <span className="inline-block bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border border-red-500/30">
              {vehicle.category.toUpperCase()}
            </span>
          </div>
        </div>
        <p className="text-gray-300 mb-4 font-light leading-relaxed">{vehicle.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {vehicle.features.map((feature, index) => (
            <span
              key={index}
              className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded-full text-xs font-medium border border-gray-600/50"
            >
              {feature}
            </span>
          ))}
        </div>
        <div className="flex items-center text-red-500 font-bold group-hover:text-red-400 uppercase tracking-wide text-sm">
          <span>View Full Details</span>
          <ArrowRight className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  )
}

export default Vehicles

