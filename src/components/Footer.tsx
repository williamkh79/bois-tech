export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-slate-800 to-slate-900 text-white border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          
          {/* Company Branding */}
          <div className="flex items-center space-x-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/src/assest/bois_tech-removebg-preview.png"
                alt="Bois Tech Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-primary-400 to-blue-400 bg-clip-text text-transparent">
                Bois Tech
              </h3>
              <p className="text-slate-400 text-xs">Wood Processing Excellence</p>
            </div>
          </div>

          {/* Services */}
          <div className="text-center md:text-left">
            <h4 className="font-semibold text-primary-300 mb-2 text-sm">Services</h4>
            <div className="text-xs text-slate-400 space-y-1">
              <p>🪚 Precision Cutting</p>
              <p>🔨 Quality Assembly</p>
            </div>
          </div>

          {/* Contact */}
          <div className="text-center md:text-left">
            <h4 className="font-semibold text-primary-300 mb-2 text-sm">Contact</h4>
            <div className="space-y-1">
              <a href="tel:+96176607296" className="flex items-center justify-center md:justify-start space-x-2 text-xs text-slate-300 hover:text-green-400 transition-colors">
                <span>📱</span>
                <span>76/607296</span>
              </a>
              <a href="tel:+96106661682" className="flex items-center justify-center md:justify-start space-x-2 text-xs text-slate-300 hover:text-blue-400 transition-colors">
                <span>📞</span>
                <span>06/661682</span>
              </a>
            </div>
          </div>

          {/* Social & CTA */}
          <div className="text-center md:text-right">
            <div className="flex justify-center md:justify-end space-x-3 mb-3">
              {/* WhatsApp */}
              <a href="https://wa.me/96176607296" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white hover:bg-green-500 transition-colors group">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 2.295c-5.477 0-9.922 4.445-9.922 9.922 0 1.752.459 3.398 1.258 4.826L2 21.7l4.847-1.271c1.367.735 2.934 1.135 4.57 1.135 5.477 0 9.922-4.445 9.922-9.922S17.494 2.295 12.017 2.295zm5.884 14.153c-.252.708-1.252 1.297-2.047 1.464-.524.108-1.209.195-3.52-.756-2.848-1.173-4.682-4.049-4.826-4.237-.144-.188-1.173-1.565-1.173-2.986s.744-2.122 1.009-2.414c.265-.292.577-.365.77-.365.194 0 .388.009.558.017.179.008.419-.068.655.499.244.587.83 2.029.903 2.177.072.148.12.32.024.508-.096.188-.144.305-.288.468-.144.164-.304.366-.433.493-.144.148-.295.308-.127.604.168.296.744 1.229 1.597 1.99 1.098.98 2.023 1.283 2.31 1.427.287.144.453.12.62-.073.167-.194.72-.842.912-1.13.192-.289.385-.24.649-.144.264.096 1.677.791 1.964.935.287.144.478.216.548.337.072.12.072.708-.18 1.416z"/>
                </svg>
              </a>
              
              {/* Facebook */}
              <a href="#" className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-500 transition-colors group">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              
              {/* Instagram */}
              <a href="#" className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white hover:from-purple-600 hover:to-pink-600 transition-all duration-300 group">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
            <a href="tel:+96176607296" className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-blue-600 text-white px-4 py-2 rounded-lg text-xs font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              <span>📞</span>
              <span>Call Now</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <p className="text-xs text-slate-400">
            © {currentYear} <span className="font-semibold text-primary-300">Bois Tech</span>. Professional Lamica Wood Processing.
          </p>
          <div className="flex space-x-4 text-xs">
            <button className="text-slate-400 hover:text-primary-300 transition-colors">Privacy</button>
            <button className="text-slate-400 hover:text-primary-300 transition-colors">Terms</button>
            <span className="text-slate-500">🇱🇧 Lebanon</span>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-4 right-4 w-10 h-10 bg-gradient-to-r from-primary-500 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center text-sm z-20"
        aria-label="Scroll to top"
      >
        ⬆️
      </button>
    </footer>
  );
}