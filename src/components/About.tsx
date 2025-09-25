export function About() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 px-3 sm:px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary-800 to-primary-600 bg-clip-text text-transparent" style={{background: 'linear-gradient(to right, var(--color-primary), var(--color-primary-dark))', backgroundClip: 'text', WebkitBackgroundClip: 'text'}}>
            About Bois Tech
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-primary-700 max-w-3xl mx-auto px-4" style={{color: 'var(--color-primary-dark)'}}>
                                                     مطابخ لامايكا - خزائن - ديكور -  تفصيل لامايكا - تقشيط

          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center mb-8 sm:mb-12 lg:mb-16">
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-800" style={{color: 'var(--color-primary)'}}>Our Story</h2>
            <p className="text-sm sm:text-base lg:text-lg text-primary-700 leading-relaxed" style={{color: 'var(--color-primary-dark)'}}>
             المؤسسة هي عبارة عن مصنع خشب نوع لامايكا (قص، تقشيط و ترکیب ) لامايكا هو لوح خشب مضغوط ملبس بصفائح ملونة تسمى ميلامين لمواكبة الحداثة والأناقة لكافة أنواع الديكور.
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-primary-700 leading-relaxed" style={{color: 'var(--color-primary-dark)'}}>
              The company is a factory for Lamica wood (cutting, peeling, installation and CNC). Lamica is a compressed wood board covered with colored sheets called melamine to keep up with modernity and elegance for all types of decoration.
            </p>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500" style={{background: 'linear-gradient(to bottom right, var(--color-primary-light), var(--color-primary))'}}>
              <div className="bg-white rounded-2xl p-6 transform -rotate-3">
                <div className="text-center">
                  <div className="text-6xl mb-4">🏭</div>
                  <h3 className="text-2xl font-bold text-primary-800 mb-2" style={{color: 'var(--color-primary)'}}>Modern Facility</h3>
                  <p className="text-primary-600" style={{color: 'var(--color-primary-dark)'}}>
                    State-of-the-art equipment and precision tools for exceptional results
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
          <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-primary-200 transform hover:scale-105 transition-all duration-300" style={{borderColor: 'var(--color-primary-light)'}}>
            <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🪚</div>
            <h3 className="text-xl sm:text-2xl font-bold text-primary-800 mb-3 sm:mb-4" style={{color: 'var(--color-primary)'}}>Precision Cutting</h3>
            <p className="text-primary-600 text-sm sm:text-base" style={{color: 'var(--color-primary-dark)'}}>
              Advanced cutting techniques with millimeter precision for perfect results every time.
            </p>
          </div>

          <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-primary-200 transform hover:scale-105 transition-all duration-300" style={{borderColor: 'var(--color-primary-light)'}}>
            <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">📐</div>
            <h3 className="text-xl sm:text-2xl font-bold text-primary-800 mb-3 sm:mb-4" style={{color: 'var(--color-primary)'}}>Expert Planing</h3>
            <p className="text-primary-600 text-sm sm:text-base" style={{color: 'var(--color-primary-dark)'}}>
              Professional planing services that deliver smooth, perfectly finished surfaces.
            </p>
          </div>

          <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-primary-200 transform hover:scale-105 transition-all duration-300" style={{borderColor: 'var(--color-primary-light)'}}>
            <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🔨</div>
            <h3 className="text-xl sm:text-2xl font-bold text-primary-800 mb-3 sm:mb-4" style={{color: 'var(--color-primary)'}}>Quality Assembly</h3>
            <p className="text-primary-600 text-sm sm:text-base" style={{color: 'var(--color-primary-dark)'}}>
              Expert assembly services combining traditional craftsmanship with modern techniques.
            </p>
          </div>

          <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-primary-200 transform hover:scale-105 transition-all duration-300" style={{borderColor: 'var(--color-primary-light)'}}>
            <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">⚙️</div>
            <h3 className="text-xl sm:text-2xl font-bold text-primary-800 mb-3 sm:mb-4" style={{color: 'var(--color-primary)'}}>CNC Machining</h3>
            <p className="text-primary-600 text-sm sm:text-base" style={{color: 'var(--color-primary-dark)'}}>
              Computer-controlled precision machining for complex designs and perfect repeatability.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 text-center text-white shadow-2xl" style={{background: 'linear-gradient(to right, var(--color-primary-light), var(--color-primary))'}}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6" style={{color: 'white'}}>Why Choose Bois Tech?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🎯</div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">Precision</h3>
              <p className="opacity-90 text-sm sm:text-base">Millimeter-perfect accuracy in every project</p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">⚡</div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">Efficiency</h3>
              <p className="opacity-90 text-sm sm:text-base">Fast turnaround times without compromising quality</p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🏆</div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">Excellence</h3>
              <p className="opacity-90 text-sm sm:text-base">Commitment to the highest standards of craftsmanship</p>
            </div>
          </div>
          
          {/* Enhanced Contact CTA with Phone Numbers */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mt-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-white">Ready to Start Your Project?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <a 
                href="tel:+96106661682"
                className="flex items-center justify-center space-x-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-4 px-6 transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📞</span>
                </div>
                <div className="text-left">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-white group-hover:underline">06/661682</span>
                    <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full">Office</span>
                  </div>
                  <p className="text-sm text-white/80">Call our office line</p>
                </div>
              </a>
              
              <a 
                href="tel:+96176607296"
                className="flex items-center justify-center space-x-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-4 px-6 transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📱</span>
                </div>
                <div className="text-left">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-white group-hover:underline">76/607296</span>
                    <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full">Mobile</span>
                  </div>
                  <p className="text-sm text-white/80">Call our mobile line</p>
                </div>
              </a>
            </div>
            <p className="text-sm text-white/70 mt-4">📞 Tap to call directly from your device</p>
          </div>
        </div>
      </div>
    </div>
  );
}
