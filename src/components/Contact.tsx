import React from 'react';

export function Contact() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 px-3 sm:px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary-800 to-primary-600 bg-clip-text text-transparent" style={{background: 'linear-gradient(to right, var(--color-primary), var(--color-primary-dark))', backgroundClip: 'text', WebkitBackgroundClip: 'text'}}>
            Contact Us
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-primary-700 max-w-3xl mx-auto px-4" style={{color: 'var(--color-primary-dark)'}}>
            Ready to start your next woodworking project? Get in touch with our expert team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl border border-primary-200" style={{borderColor: 'var(--color-primary-light)'}}>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary-800 mb-4 sm:mb-6" style={{color: 'var(--color-primary)'}}>Get In Touch</h2>
              
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white text-xl" style={{background: 'linear-gradient(to right, var(--color-primary-light), var(--color-primary))'}}>
                    📍
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-800 mb-1" style={{color: 'var(--color-primary)'}}>Location</h3>
                    <p className="text-primary-600" style={{color: 'var(--color-primary-dark)'}}>
                      Zgharta - Akbe<br />
                      Lamica Industrial Zone<br />
                      North Lebanon
                    </p>
                    <button 
                      onClick={() => window.open('https://maps.google.com/?q=34.41127,35.88293+(Bois+Tech+Workshop)', '_blank')}
                      className="mt-2 text-sm bg-primary-500 text-white px-3 py-1 rounded-lg hover:bg-primary-600 transition-colors duration-200"
                      style={{backgroundColor: 'var(--color-primary)'}}
                    >
                      📍 View on Map
                    </button>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white text-lg sm:text-xl shadow-lg" style={{background: 'linear-gradient(to right, var(--color-primary-light), var(--color-primary))'}}>
                    📞
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-primary-800 mb-2 text-sm sm:text-base" style={{color: 'var(--color-primary)'}}>Phone Numbers</h3>
                    <div className="space-y-2">
                      <a 
                        href="tel:+96106661682"
                        className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2 text-primary-600 hover:text-primary-800 transition-colors duration-200 group"
                        style={{color: 'var(--color-primary-dark)'}}
                      >
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                          <span className="group-hover:underline font-medium text-sm sm:text-base">06/661682</span>
                        </div>
                        <span className="text-xs bg-primary-100 px-2 py-1 rounded-full self-start" style={{backgroundColor: 'rgba(59, 130, 246, 0.1)'}}>Office</span>
                      </a>
                      <a 
                        href="tel:+96176607296"
                        className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2 text-primary-600 hover:text-primary-800 transition-colors duration-200 group"
                        style={{color: 'var(--color-primary-dark)'}}
                      >
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                          <span className="group-hover:underline font-medium text-sm sm:text-base">76/607296</span>
                        </div>
                        <span className="text-xs bg-green-100 px-2 py-1 rounded-full self-start">Mobile</span>
                      </a>
                    </div>
                    <p className="text-xs text-primary-500 mt-2" style={{color: 'var(--color-primary-light)'}}>Click to call directly</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white text-xl shadow-lg" style={{background: 'linear-gradient(to right, var(--color-primary-light), var(--color-primary))'}}>
                    ✉️
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-primary-800 mb-2" style={{color: 'var(--color-primary)'}}>Email Addresses</h3>
                    <div className="space-y-2">
                      <a 
                        href="mailto:info@boistech.com"
                        className="flex items-center space-x-2 text-primary-600 hover:text-primary-800 transition-colors duration-200 group"
                        style={{color: 'var(--color-primary-dark)'}}
                      >
                        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                        <span className="group-hover:underline font-medium">info@boistech.com</span>
                        <span className="text-xs bg-blue-100 px-2 py-1 rounded-full" style={{backgroundColor: 'rgba(59, 130, 246, 0.1)'}}>General</span>
                      </a>
                      <a 
                        href="mailto:projects@boistech.com"
                        className="flex items-center space-x-2 text-primary-600 hover:text-primary-800 transition-colors duration-200 group"
                        style={{color: 'var(--color-primary-dark)'}}
                      >
                        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                        <span className="group-hover:underline font-medium">projects@boistech.com</span>
                        <span className="text-xs bg-purple-100 px-2 py-1 rounded-full">Projects</span>
                      </a>
                    </div>
                    <p className="text-xs text-primary-500 mt-2" style={{color: 'var(--color-primary-light)'}}>Click to send email directly</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white text-xl" style={{background: 'linear-gradient(to right, var(--color-primary-light), var(--color-primary))'}}>
                    🕒
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-800 mb-1" style={{color: 'var(--color-primary)'}}>Business Hours</h3>
                    <p className="text-primary-600" style={{color: 'var(--color-primary-dark)'}}>
                      Monday - Friday: 7:30 AM - 4:00 PM<br />
                      Saturday: 7:30 AM - 1:30 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 text-white shadow-xl" style={{background: 'linear-gradient(to right, var(--color-primary-light), var(--color-primary))'}}>
              <h3 className="text-2xl font-bold mb-4" style={{color: 'white'}}>Our Services</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <span>🪚</span>
                  <span>Precision Cutting</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>📐</span>
                  <span>Wood Planing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>🔨</span>
                  <span>Expert Assembly</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>⚙️</span>
                  <span>CNC Machining</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-primary-200" style={{borderColor: 'var(--color-primary-light)'}}>
            <h2 className="text-3xl font-bold text-primary-800 mb-6" style={{color: 'var(--color-primary)'}}>Send Us a Message</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-sm font-medium text-primary-700 mb-2" style={{color: 'var(--color-primary-dark)'}}>
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-primary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-sm sm:text-base"
                    style={{borderColor: 'var(--color-primary-light)'}}
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary-700 mb-2" style={{color: 'var(--color-primary-dark)'}}>
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-primary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-sm sm:text-base"
                    style={{borderColor: 'var(--color-primary-light)'}}
                    placeholder="Your last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-700 mb-2" style={{color: 'var(--color-primary-dark)'}}>
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-primary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-sm sm:text-base"
                  style={{borderColor: 'var(--color-primary-light)'}}
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-700 mb-2" style={{color: 'var(--color-primary-dark)'}}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-primary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-sm sm:text-base"
                  style={{borderColor: 'var(--color-primary-light)'}}
                  placeholder="76549917"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-700 mb-2" style={{color: 'var(--color-primary-dark)'}}>
                  Service Needed
                </label>
                <select className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-primary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-sm sm:text-base" style={{borderColor: 'var(--color-primary-light)'}}>
                  <option value="">Select a service</option>
                  <option value="cnc">CNC Machining</option>
                  <option value="cutting">Precision Cutting</option>
                  <option value="planing">Wood Planing</option>
                  <option value="assembly">Assembly Services</option>
                  <option value="consultation">Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-700 mb-2" style={{color: 'var(--color-primary-dark)'}}>
                  Project Details
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-primary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all resize-none text-sm sm:text-base"
                  style={{borderColor: 'var(--color-primary-light)'}}
                  placeholder="Tell us about your project requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
                style={{background: 'linear-gradient(to right, var(--color-primary-light), var(--color-primary))'}}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Enhanced Find Us Section with Interactive Map */}
        <div className="mt-12 sm:mt-16 bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl border border-primary-200" style={{borderColor: 'var(--color-primary-light)'}}>
          <h2 className="text-2xl sm:text-3xl font-bold text-primary-800 mb-4 sm:mb-6 text-center" style={{color: 'var(--color-primary)'}}>Find Us</h2>
          
          {/* Location Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white" style={{backgroundColor: 'var(--color-primary)'}}>
                  📍
                </div>
                <div>
                  <h3 className="font-bold text-primary-800 text-sm sm:text-base" style={{color: 'var(--color-primary)'}}>Address</h3>
                  <p className="text-primary-600 text-sm sm:text-base" style={{color: 'var(--color-primary-dark)'}}>Zgharta - Akbe, Lamica Industrial Zone, North Lebanon</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm sm:text-base" style={{backgroundColor: 'var(--color-primary)'}}>
                  🚪
                </div>
                <div>
                  <h3 className="font-bold text-primary-800 text-sm sm:text-base" style={{color: 'var(--color-primary)'}}>Access</h3>
                  <p className="text-primary-600 text-sm sm:text-base" style={{color: 'var(--color-primary-dark)'}}>Easy access from main Zgharta road</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm sm:text-base" style={{backgroundColor: 'var(--color-primary)'}}>
                  🏢
                </div>
                <div>
                  <h3 className="font-bold text-primary-800 text-sm sm:text-base" style={{color: 'var(--color-primary)'}}>Workshop</h3>
                  <p className="text-primary-600 text-sm sm:text-base" style={{color: 'var(--color-primary-dark)'}}>Modern facility with CNC equipment</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3 sm:space-y-4">
              <button 
                onClick={() => window.open('https://maps.google.com/?q=34.41127,35.88293+(Bois+Tech+Workshop)', '_blank')}
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2 text-sm sm:text-base"
                style={{background: 'linear-gradient(to right, var(--color-primary-light), var(--color-primary))'}}
              >
                <span>🗺️</span>
                <span>Open in Google Maps</span>
              </button>
              
              <button 
                onClick={() => window.open('https://waze.com/ul?ll=34.41127,35.88293&navigate=yes&zoom=17', '_blank')}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2 text-sm sm:text-base"
              >
                <span>🚗</span>
                <span>Navigate with Waze</span>
              </button>
              
              <div className="bg-primary-50 rounded-xl p-3 sm:p-4" style={{backgroundColor: 'rgba(59, 130, 246, 0.1)'}}>
                <h4 className="font-bold text-primary-800 mb-2 text-sm sm:text-base" style={{color: 'var(--color-primary)'}}>Directions</h4>
                <p className="text-sm text-primary-600" style={{color: 'var(--color-primary-dark)'}}>
                  From Tripoli: Take the coastal highway north to Zgharta, then follow signs to Akbe Industrial Zone.
                </p>
              </div>
            </div>
          </div>
          
          {/* Embedded Map */}
          <div className="aspect-video bg-gradient-to-br from-primary-100 to-slate-100 rounded-2xl overflow-hidden" style={{background: 'linear-gradient(to bottom right, var(--color-primary-light), rgba(248, 250, 252))'}}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d443.06005592060455!2d35.882928277223996!3d34.41127241078603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2slb!4v1758474628733!5m2!1sen!2slb"
              width="100%"
              height="100%"
              style={{border: 0}}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bois Tech Location - Zgharta Akbe"
            />
          </div>
        </div>
      </div>
    </div>
  );
}