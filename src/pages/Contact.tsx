import { useState } from 'react'
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Build WhatsApp message with form data
    const whatsappMessage = `Hello Tata Commercial Vehicles,

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Subject: ${formData.subject || 'General Inquiry'}

Message:
${formData.message}`
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage)
    
    // Redirect to WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/919848529755?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
    
    // Reset form after a short delay
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="premium-gradient pattern-diamond min-h-screen">
      {/* Header Section - Premium Design, Mobile Optimized */}
      <section className="relative h-[280px] sm:h-[350px] md:h-[400px] lg:h-[500px] bg-black text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/95cdfeef.jpg"
            alt="Contact Us"
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1920&h=1080&fit=crop';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-red-600 px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-lg mb-4 sm:mb-6 inline-block shadow-xl">
              <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-white uppercase tracking-wide">Contact Us</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-2 sm:mb-4 text-white px-2 tracking-tight">Get In Touch</h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 px-2 font-light">We're Here to Help You</p>
          </div>
        </div>
      </section>

      {/* Contact Information and Form - Premium Design, Mobile Optimized */}
      <section className="py-6 sm:py-8 md:py-12 lg:py-16 premium-gradient">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">Get in Touch</h2>
              <div className="w-16 sm:w-20 md:w-24 h-1 bg-red-500 mb-4 sm:mb-6"></div>
              <p className="text-base sm:text-lg text-gray-300 mb-6 sm:mb-8">
                Have questions about our vehicles? Want to explore partnership opportunities? Our team is ready to assist you.
              </p>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start bg-gray-800 p-4 sm:p-6 rounded-lg border border-gray-700">
                  <div className="bg-red-600 p-2 sm:p-3 rounded-full mr-3 sm:mr-4 flex-shrink-0">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white mb-1 sm:mb-2 tracking-tight">Phone</h3>
                    <a
                      href="tel:+919848529755"
                      className="text-red-400 hover:text-red-300 transition-colors text-base sm:text-lg font-semibold block break-all"
                    >
                      +91 98485 29755
                    </a>
                    <p className="text-sm sm:text-base text-gray-400 mt-1">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start bg-gray-800 p-4 sm:p-6 rounded-lg border border-gray-700">
                  <div className="bg-red-600 p-2 sm:p-3 rounded-full mr-3 sm:mr-4 flex-shrink-0">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white mb-1 sm:mb-2 tracking-tight">Email</h3>
                    <a
                      href="mailto:info@tatacommercialvehicles.com"
                      className="text-red-400 hover:text-red-300 transition-colors text-base sm:text-lg font-semibold block break-all"
                    >
                      info@tatacommercialvehicles.com
                    </a>
                    <p className="text-sm sm:text-base text-gray-400 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start bg-gray-800 p-4 sm:p-6 rounded-lg border border-gray-700">
                  <div className="bg-red-600 p-2 sm:p-3 rounded-full mr-3 sm:mr-4 flex-shrink-0">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white mb-1 sm:mb-2 tracking-tight">Head Office</h3>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=48-16-7%2F5A+Mahanadu+Road+Vijayawada+520008"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 text-base sm:text-lg hover:text-red-400 transition-colors block font-light"
                    >
                      #48-16-7/5A, Mahanadu Road,<br />
                      Vijayawada - 520008<br />
                      Andhra Pradesh, India
                    </a>
                  </div>
                </div>

                <div className="flex items-start bg-gray-800 p-4 sm:p-6 rounded-lg border border-gray-700">
                  <div className="bg-red-600 p-2 sm:p-3 rounded-full mr-3 sm:mr-4 flex-shrink-0">
                    <MessageCircle className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white mb-1 sm:mb-2 tracking-tight">WhatsApp</h3>
                    <a
                      href="https://wa.me/919848529755"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-400 hover:text-red-300 transition-colors text-base sm:text-lg font-semibold block"
                    >
                      Chat with us on WhatsApp
                    </a>
                    <p className="text-sm sm:text-base text-gray-400 mt-1">Quick response for urgent queries</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-gray-800 p-4 sm:p-6 md:p-8 rounded-xl shadow-xl border-2 border-gray-700">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">Send Us a Message</h2>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-600 bg-gray-900 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-600 bg-gray-900 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-600 bg-gray-900 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold text-white mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-600 bg-gray-900 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Select a subject</option>
                        <option value="vehicles">Vehicle Inquiry</option>
                        <option value="ace-series">Ace Series</option>
                        <option value="intra-series">Intra Series</option>
                        <option value="yodha-series">Yodha Series</option>
                        <option value="electric-vehicles">Electric Vehicles</option>
                        <option value="partnership">Partnership Opportunities</option>
                        <option value="other">Other Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border-2 border-gray-600 bg-gray-900 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Tell us how we can help you..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-600 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-lg font-black text-base sm:text-lg hover:bg-red-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center min-h-[44px] uppercase tracking-wide"
                    >
                      <MessageCircle className="mr-2" size={20} />
                      <span className="text-sm sm:text-base">Send Message via WhatsApp</span>
                    </button>
                  </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section - Premium Design */}
      <section className="py-8 sm:py-12 md:py-16 bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Find Us on the Map</h2>
              <div className="w-24 h-1 bg-red-500 mx-auto"></div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-2xl border-2 sm:border-4 border-red-600">
            <iframe
              src="https://www.google.com/maps?q=16.5128133,80.6725531&hl=en&z=16&output=embed"
              width="100%"
              height="300"
              className="sm:h-[400px] md:h-[450px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Tata Commercial Vehicles Head Office Location"
            ></iframe>
          </div>

          <div className="mt-4 sm:mt-6 text-center">
            <a
              href="https://wa.me/919848529755?text=Hi,%20I%20need%20directions%20to%20your%20location"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 sm:px-8 rounded-lg transition-colors shadow-lg hover:shadow-xl min-h-[44px] text-sm sm:text-base"
            >
              <MessageCircle className="mr-2" size={20} />
              <span className="hidden sm:inline">Get Directions via WhatsApp</span>
              <span className="sm:hidden">Get Directions</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section - Premium Design */}
      <section className="py-8 sm:py-12 md:py-16 premium-gradient text-white border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 tracking-tight">We're Always Available</h2>
          <div className="w-24 h-1 bg-red-500 mx-auto mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-10 px-2 text-gray-300 font-light leading-relaxed">
            Whether you have a question, need support, or want to explore business opportunities, the Tata Commercial Vehicles team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-5">
            <a
              href="tel:+919848529755"
              className="bg-red-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-lg font-black text-base sm:text-lg hover:bg-red-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center justify-center min-h-[50px] uppercase tracking-wide"
            >
              <Phone className="mr-2" size={20} />
              Call Now
            </a>
            <a
              href="https://wa.me/919848529755"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-lg font-black text-base sm:text-lg hover:bg-green-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center justify-center min-h-[50px] uppercase tracking-wide"
            >
              <MessageCircle className="mr-2" size={20} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
