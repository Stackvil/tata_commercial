import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => {
    return location.pathname === path
  }

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/vehicles', label: 'Vehicles' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ]

  return (
    <>
      {/* Top Bar - Dark Grey */}
      <div className="bg-gray-800 text-white py-2 text-xs">
        <div className="max-w-7xl mx-auto px-3">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
            <div className="flex flex-wrap items-center gap-3 justify-center sm:justify-start w-full sm:w-auto">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=48-16-7%2F5A+Mahanadu+Road+Vijayawada+520008"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center hover:text-blue-400 transition-colors text-xs min-h-[44px] px-2"
              >
                <MapPin size={14} className="mr-1.5 flex-shrink-0" />
                <span className="hidden sm:inline">#48-16-7/5A, Mahanadu Road, Vijayawada - 520008</span>
                <span className="sm:hidden">Vijayawada - 520008</span>
              </a>
              <a href="mailto:info@tatacommercialvehicles.com" className="flex items-center hover:text-blue-400 transition-colors text-xs min-h-[44px] px-2">
                <Mail size={14} className="mr-1.5 flex-shrink-0" />
                <span className="hidden sm:inline">info@tatacommercialvehicles.com</span>
                <span className="sm:hidden">Email</span>
              </a>
              <a href="tel:+919848529755" className="flex items-center hover:text-blue-400 transition-colors text-xs min-h-[44px] px-2">
                <Phone size={14} className="mr-1.5 flex-shrink-0" />
                +91 98485 29755
              </a>
            </div>
            <div className="flex items-center gap-3">
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center">
                <Instagram size={18} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center">
                <Facebook size={18} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center">
                <Youtube size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar - Premium Design */}
      <header className="bg-black/95 backdrop-blur-md shadow-xl sticky top-0 z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center py-2.5 sm:py-3">
            {/* Logo */}
            <Link to="/" className="flex items-center cursor-pointer space-x-2 group min-h-[44px] min-w-[44px]">
              <div className="relative flex-shrink-0">
                <img
                  src="/images/logo.jpg"
                  alt="Tata Commercial Vehicles Logo"
                  className="h-10 w-10 sm:h-12 sm:w-12 object-contain transition-transform duration-300 group-hover:scale-105 rounded-lg shadow-sm"
                  style={{ maxHeight: '48px', maxWidth: '48px' }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent && !parent.querySelector('.fallback-logo')) {
                      const fallback = document.createElement('div');
                      fallback.className = 'fallback-logo bg-blue-600 text-white h-10 w-10 sm:h-12 sm:w-12 rounded-lg flex items-center justify-center font-black text-lg sm:text-xl shadow-sm';
                      fallback.textContent = 'T';
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
              <div className="flex flex-col hidden sm:flex">
                <div className="text-base sm:text-lg lg:text-xl font-black text-white leading-tight tracking-tight">TATA COMMERCIAL</div>
                <div className="text-[10px] sm:text-xs text-gray-400 font-semibold tracking-wide">Premium Commercial Vehicles</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs font-semibold uppercase tracking-wide transition-colors px-2 py-1 min-h-[44px] flex items-center ${
                    isActive(link.path)
                      ? 'text-blue-400 border-b-2 border-blue-400'
                      : 'text-gray-300 hover:text-blue-400'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative z-50 p-3 rounded-lg transition-all duration-300 hover:bg-gray-800 active:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMenuOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-gray-700 animate-fadeInLeft">
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                      isActive(link.path)
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-300 hover:bg-gray-800 hover:text-blue-400'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-gray-700 space-y-2">
                  <a
                    href="tel:+919848529755"
                    className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>+91 98485 29755</span>
                  </a>
                  <a
                    href="mailto:info@tatacommercialvehicles.com"
                    className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span className="text-xs break-all">info@tatacommercialvehicles.com</span>
                  </a>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  )
}

export default Header
