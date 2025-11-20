import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black text-gray-300 border-t border-gray-800">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <img
                src="/images/logo.jpg"
                alt="Tata Commercial Vehicles"
                className="h-12 w-auto"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Your trusted partner for premium commercial vehicles. We offer a wide range of reliable
              and efficient Tata vehicles for all your business needs.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-all duration-300 hover:transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-all duration-300 hover:transform hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-all duration-300 hover:transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-all duration-300 hover:transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg uppercase tracking-wide">Explore</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-red-500 transition-colors text-gray-400 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="hover:text-red-500 transition-colors text-gray-400 hover:text-white">
                  All Vehicles
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-red-500 transition-colors text-gray-400 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-red-500 transition-colors text-gray-400 hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Vehicle Categories */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg uppercase tracking-wide">Categories</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/vehicles?category=ace"
                  className="hover:text-red-500 transition-colors text-gray-400 hover:text-white"
                >
                  Ace Series
                </Link>
              </li>
              <li>
                <Link
                  to="/vehicles?category=intra"
                  className="hover:text-red-500 transition-colors text-gray-400 hover:text-white"
                >
                  Intra Series
                </Link>
              </li>
              <li>
                <Link
                  to="/vehicles?category=yodha"
                  className="hover:text-red-500 transition-colors text-gray-400 hover:text-white"
                >
                  Yodha Series
                </Link>
              </li>
              <li>
                <Link
                  to="/vehicles?category=ev"
                  className="hover:text-red-500 transition-colors text-gray-400 hover:text-white"
                >
                  Electric Vehicles
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg uppercase tracking-wide">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400 leading-relaxed">
                  48-16-7/5A Mahanadu Road<br />
                  Vijayawada, 520008
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-red-600 flex-shrink-0" />
                <a 
                  href="tel:+919848529755" 
                  className="hover:text-red-500 transition-colors text-gray-400 hover:text-white font-semibold"
                >
                  +91 98485 29755
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-red-600 flex-shrink-0" />
                <a
                  href="mailto:info@tatacommercialvehicles.com"
                  className="hover:text-red-500 transition-colors text-gray-400 hover:text-white text-sm break-all"
                >
                  info@tatacommercialvehicles.com
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="https://wa.me/919848529755"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-semibold"
                >
                  <span>WhatsApp Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {currentYear} Tata Commercial Vehicles. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Designed with ❤️ for your business success
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

