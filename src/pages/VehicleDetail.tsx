import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Download, CheckCircle, Truck, Star, Phone, Mail, Play, Zap, Fuel, Gauge, Shield } from 'lucide-react'
import { getVehicleById } from '../data/tataVehicles'
import type { Vehicle } from '../data/tataVehicles'

const VehicleDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [galleryImages, setGalleryImages] = useState<string[]>([])

  useEffect(() => {
    if (id) {
      const foundVehicle = getVehicleById(parseInt(id))
      setVehicle(foundVehicle || null)
      if (!foundVehicle) {
        navigate('/vehicles')
      } else {
        // Set all images for gallery
        setGalleryImages(foundVehicle.images || [])
        setSelectedImageIndex(0)
      }
    }
  }, [id, navigate])

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <Truck className="h-24 w-24 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Vehicle not found</h2>
          <Link to="/vehicles" className="text-blue-600 hover:text-blue-700">
            Back to Vehicles
          </Link>
        </div>
      </div>
    )
  }

  const specs = vehicle.specs
  const vehicleNameParts = vehicle.name.split(' ')
  const modelNumber = vehicleNameParts[vehicleNameParts.length - 1] || vehicle.name

  // Extract key performance stats
  const getPerformanceStat = (key: string) => {
    return specs[key as keyof typeof specs] || ''
  }

  const performanceStats = [
    { label: 'Max Power', value: getPerformanceStat('power') || 'N/A', icon: Zap },
    { label: 'Payload', value: getPerformanceStat('payload') || 'N/A', icon: Gauge },
    { label: 'Top Speed', value: getPerformanceStat('maxSpeed') || 'N/A', icon: Fuel },
  ].filter(stat => stat.value !== 'N/A')

  return (
    <div className="min-h-screen bg-white" style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #f9fafb 100%)' }}>
      {/* Hero Section - Large Model Number Background + Main Image, Mobile Optimized */}
      <section className="relative min-h-[70vh] sm:min-h-[80vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-white">
        {/* Background Model Number */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="text-[150px] sm:text-[250px] md:text-[400px] lg:text-[500px] xl:text-[600px] font-black text-gray-100 select-none" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}>
            {modelNumber}
          </h1>
        </div>

        {/* Back Navigation - Top Left */}
        <div className="absolute top-8 left-8 z-20">
          <Link
            to="/vehicles"
            className="inline-flex items-center text-gray-700 hover:text-black transition-colors bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md"
          >
            <span className="mr-2">←</span>
            Back
          </Link>
        </div>

        {/* Main Vehicle Image, Mobile Optimized */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 pt-12 sm:pt-16 md:pt-24 pb-8 sm:pb-12">
          <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] flex items-center justify-center">
            {vehicle.images && vehicle.images[selectedImageIndex] && (
              <img
                src={vehicle.images[selectedImageIndex]}
                alt={vehicle.name}
                className="max-h-full max-w-full object-contain drop-shadow-2xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/placeholder-vehicle.svg'
                }}
              />
            )}
          </div>

          {/* Vehicle Name and Category Badge, Mobile Optimized */}
          <div className="mt-6 sm:mt-8 text-center px-3">
            <div className="inline-block bg-black text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4 text-xs sm:text-sm font-semibold uppercase tracking-wide">
              {vehicle.category}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-3 sm:mb-4 tracking-tight leading-tight">
              {vehicle.name}
            </h2>
            {vehicle.popular && (
              <div className="inline-flex items-center bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-semibold">
                <Star className="h-4 w-4 fill-current mr-2" />
                Popular Choice
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Performance Stats Section */}
      {performanceStats.length > 0 && (
        <section className="bg-black text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {performanceStats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="text-center">
                    <Icon className="h-12 w-12 mx-auto mb-4 text-white/70" />
                    <div className="text-5xl md:text-6xl font-bold mb-2" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900 }}>
                      {stat.value}
                    </div>
                    <div className="text-gray-400 uppercase tracking-wide text-sm font-semibold">
                      {stat.label}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6 tracking-tight">ABOUT US</h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Description */}
            <div>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
                {vehicle.description}
              </p>
              <p className="text-base text-gray-600 leading-relaxed mb-8">
                The {vehicle.name} represents the pinnacle of commercial vehicle engineering, 
                blending reliability with exceptional performance. Designed for businesses that 
                demand excellence, it delivers unmatched durability, efficiency, and the purest 
                Tata driving experience.
              </p>
              
              {/* CTA Button */}
              <Link
                to="/contact"
                className="inline-flex items-center bg-black text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group"
              >
                EXPLORE NOW
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Secondary Vehicle Image */}
            {vehicle.images && vehicle.images.length > 1 && (
              <div className="relative h-[400px] bg-gray-100 rounded-2xl overflow-hidden">
                <img
                  src={vehicle.images[1]}
                  alt={`${vehicle.name} side view`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder-vehicle.svg'
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      {vehicle.features && vehicle.features.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold text-black mb-6 tracking-tight">FEATURES</h2>
              <div className="w-24 h-1 bg-black mx-auto mb-8"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {vehicle.features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-black rounded-full p-2 group-hover:bg-blue-600 transition-colors">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-gray-800 font-medium text-lg flex-1">{feature}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Specifications Section */}
      {Object.keys(specs).length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold text-black mb-6 tracking-tight">SPECIFICATIONS</h2>
              <div className="w-24 h-1 bg-black mx-auto mb-8"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(specs).map(([key, value]) => (
                value && (
                  <div key={key} className="border-b-2 border-gray-200 pb-4">
                    <div className="text-sm text-gray-500 uppercase tracking-wide mb-2 font-semibold">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="text-xl font-bold text-black">
                      {value}
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {galleryImages.length > 1 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold text-black mb-6 tracking-tight">GALLERY</h2>
              <div className="w-24 h-1 bg-black mx-auto mb-8"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galleryImages.slice(0, 9).map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer"
                >
                  <img
                    src={image}
                    alt={`${vehicle.name} gallery ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder-vehicle.svg'
                    }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                </button>
              ))}
            </div>

            {galleryImages.length > 9 && (
              <div className="text-center mt-12">
                <button className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                  SEE MORE
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Test Drive / Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-black rounded-full mb-6">
              <Truck className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6 tracking-tight">TEST DRIVE NOW</h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8"></div>
          </div>

          <p className="text-lg md:text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">
            Experience the thrill of the {vehicle.name} with a test drive that showcases its 
            precision handling, exceptional performance, and reliability that businesses trust.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/contact"
              className="bg-black text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-flex items-center"
            >
              <Phone className="mr-3 h-5 w-5" />
              Book Test Drive
            </Link>
            <a
              href="mailto:info@tatacommercialvehicles.com"
              className="bg-white border-2 border-black text-black px-10 py-5 rounded-lg font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-flex items-center"
            >
              <Mail className="mr-3 h-5 w-5" />
              Contact Us
            </a>
          </div>

          {vehicle.catalog && (
            <div className="mt-8">
              <a
                href={vehicle.catalog}
                download
                className="inline-flex items-center text-black hover:text-gray-700 transition-colors font-semibold"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Brochure
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default VehicleDetail
