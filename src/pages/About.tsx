import { Target, Eye, Award, Users, Truck, Shield, Zap, TrendingUp } from 'lucide-react'

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header Section, Mobile Optimized */}
      <section className="relative h-[350px] sm:h-[400px] md:h-[450px] lg:h-[500px] bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
        {/* Background with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-black/95" />
        
        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-8 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black mb-4 sm:mb-6 text-white tracking-tight px-2">
              ABOUT US
            </h1>
            <div className="w-20 sm:w-24 h-1 bg-red-600 mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 font-light max-w-3xl mx-auto px-4">
              Your Trusted Partner for Premium Commercial Vehicles in Vijayawada
            </p>
          </div>
        </div>
      </section>

      {/* Main About Section with Images, Mobile Optimized */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center mb-12 sm:mb-16 md:mb-20">
            {/* Left - Content */}
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black mb-4 sm:mb-6 tracking-tight">
                Our Story
              </h2>
              <div className="w-20 sm:w-24 h-1 bg-red-600 mb-6 sm:mb-8" />
              <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed">
                <p>
                  Tata Commercial Vehicles is your trusted partner for premium commercial vehicles. 
                  We offer a comprehensive range of reliable and efficient Tata vehicles designed to 
                  meet the diverse needs of modern businesses.
                </p>
                <p>
                  With a commitment to excellence and customer satisfaction, we provide top-quality 
                  commercial vehicles including the Ace series, Intra series, Yodha series, and 
                  electric vehicles.
                </p>
                <p>
                  Our mission is to empower businesses with reliable transportation solutions that 
                  drive growth and success. We combine Tata's legendary reliability with exceptional 
                  service to ensure your business keeps moving forward.
                </p>
              </div>
            </div>

            {/* Right - Large Image, Mobile Optimized */}
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl order-1 lg:order-2">
              <img
                src="/images/about/1.png"
                alt="Best Tata Commercial Vehicles Dealer in Vijayawada - Top Service Provider"
                className="w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop';
                }}
              />
            </div>
          </div>

          {/* Image Gallery Grid, Mobile Optimized */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-12 sm:mb-16 md:mb-20">
            <div className="relative h-40 sm:h-48 md:h-56 lg:h-64 rounded-lg sm:rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow active:scale-95">
              <img
                src="/images/about/2.png"
                alt="Tata Commercial Vehicles - Best Dealer in Vijayawada"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop';
                }}
              />
            </div>
            <div className="relative h-40 sm:h-48 md:h-56 lg:h-64 rounded-lg sm:rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow active:scale-95">
              <img
                src="/tata/tata_ace/ACE CNG 2.0(Bi-Fuel)/2.png"
                alt="Tata Ace CNG - Top Service Provider in Vijayawada"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop';
                }}
              />
            </div>
            <div className="relative h-40 sm:h-48 md:h-56 lg:h-64 rounded-lg sm:rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow active:scale-95">
              <img
                src="/tata/tata_ace/Ace HT+/2.png"
                alt="Tata Ace HT+ - Best Commercial Vehicle in Vijayawada"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop';
                }}
              />
            </div>
            <div className="relative h-40 sm:h-48 md:h-56 lg:h-64 rounded-lg sm:rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow active:scale-95">
              <img
                src="/tata/tata_ace/Ace Pro Bi-fuel/1.png"
                alt="Tata Ace Pro - Premium Commercial Vehicle in Vijayawada"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-black mb-6 tracking-tight">
              OUR COMPANY&apos;S
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20">
            {/* Vision */}
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-6 flex items-center">
                <Eye size={32} className="mr-4 text-white" />
                <h3 className="text-2xl font-black uppercase tracking-wide">VISION</h3>
              </div>
              <div className="p-10">
                <p className="text-lg text-gray-700 text-center leading-relaxed font-light">
                  To be the leading provider of commercial vehicles, delivering innovative 
                  solutions that drive business success and create lasting value for our customers.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-6 flex items-center">
                <Target size={32} className="mr-4 text-white" />
                <h3 className="text-2xl font-black uppercase tracking-wide">MISSION</h3>
              </div>
              <div className="p-10">
                <p className="text-lg text-gray-700 text-center leading-relaxed font-light">
                  Empowering businesses with reliable commercial vehicles, exceptional service, 
                  and innovative solutions while building lasting partnerships and contributing 
                  to our customers' success.
                </p>
              </div>
            </div>
          </div>

          {/* Large Image Section */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/images/about/1.png"
              alt="Tata Commercial Vehicles"
              className="w-full h-[500px] object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop';
              }}
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-black mb-6 tracking-tight">
              Our Values
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex justify-center mb-6">
                <div className="bg-red-100 p-5 rounded-full border-2 border-red-600">
                  <Award size={40} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-xl font-black text-black mb-4 tracking-tight">
                Integrity
              </h3>
              <p className="text-gray-700 font-light leading-relaxed">
                We conduct business with the highest ethical standards, building trust 
                with every interaction.
              </p>
            </div>

            <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex justify-center mb-6">
                <div className="bg-red-100 p-5 rounded-full border-2 border-red-600">
                  <Users size={40} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-xl font-black text-black mb-4 tracking-tight">
                Customer First
              </h3>
              <p className="text-gray-700 font-light leading-relaxed">
                Our customers are at the heart of everything we do. Your success is our success.
              </p>
            </div>

            <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex justify-center mb-6">
                <div className="bg-red-100 p-5 rounded-full border-2 border-red-600">
                  <Target size={40} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-xl font-black text-black mb-4 tracking-tight">
                Excellence
              </h3>
              <p className="text-gray-700 font-light leading-relaxed">
                We strive for excellence in every aspect of our business, continuously 
                improving and innovating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-black mb-4 text-red-600">30+</div>
              <div className="text-gray-300 font-medium uppercase tracking-wide text-sm">Vehicle Models</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-black mb-4 text-red-600">30+</div>
              <div className="text-gray-300 font-medium uppercase tracking-wide text-sm">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-black mb-4 text-red-600">50K+</div>
              <div className="text-gray-300 font-medium uppercase tracking-wide text-sm">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-black mb-4 text-red-600">100+</div>
              <div className="text-gray-300 font-medium uppercase tracking-wide text-sm">Service Centers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-black mb-6 tracking-tight">
              Why Choose Us
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-6">
              <div className="flex justify-center mb-6">
                <div className="bg-red-100 p-4 rounded-full border-2 border-red-600">
                  <Shield size={32} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-lg font-black text-black mb-3">Reliable Quality</h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">
                Built with Tata's legendary reliability and durability
              </p>
            </div>

            <div className="text-center p-6">
              <div className="flex justify-center mb-6">
                <div className="bg-red-100 p-4 rounded-full border-2 border-red-600">
                  <Zap size={32} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-lg font-black text-black mb-3">Fuel Efficient</h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">
                Optimized engines for maximum fuel economy
              </p>
            </div>

            <div className="text-center p-6">
              <div className="flex justify-center mb-6">
                <div className="bg-red-100 p-4 rounded-full border-2 border-red-600">
                  <TrendingUp size={32} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-lg font-black text-black mb-3">Advanced Technology</h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">
                Latest features and technology for superior performance
              </p>
            </div>

            <div className="text-center p-6">
              <div className="flex justify-center mb-6">
                <div className="bg-red-100 p-4 rounded-full border-2 border-red-600">
                  <Truck size={32} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-lg font-black text-black mb-3">Warranty & Support</h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">
                Comprehensive warranty and excellent after-sales service
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
