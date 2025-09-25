import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function HeroWithMoreMargin() {
  const featuredProjects = useQuery(api.projects.list, { featured: true });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-16 sm:py-20 lg:py-24">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-slate-100">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Hero Content */}
        <div className="text-center mb-16 sm:mb-20 lg:mb-24">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-8 sm:mb-10 bg-gradient-to-r from-blue-800 via-blue-600 to-slate-700 bg-clip-text text-transparent animate-fade-in leading-tight">
            Bois Tech
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-blue-700 mb-6 sm:mb-8 font-light animate-slide-up">
            Precision Wood Craftsmanship
          </p>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-600 mb-12 sm:mb-16 max-w-5xl mx-auto animate-slide-up-delay leading-relaxed px-6">
            Expert wood cutting, planing, assembly, and CNC machining services.
            Transforming raw timber into masterpieces with cutting-edge technology and traditional craftsmanship.
          </p>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-16 sm:mb-20">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-8 sm:px-10 py-8 sm:py-10 shadow-xl border border-blue-200 transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl sm:text-4xl mb-4">🪚</div>
              <h3 className="font-bold text-blue-800 text-base sm:text-lg mb-2">Precision Cutting</h3>
              <p className="text-blue-600 text-sm sm:text-base">Advanced cutting techniques</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-8 sm:px-10 py-8 sm:py-10 shadow-xl border border-blue-200 transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl sm:text-4xl mb-4">🔧</div>
              <h3 className="font-bold text-blue-800 text-base sm:text-lg mb-2">CNC Machining</h3>
              <p className="text-blue-600 text-sm sm:text-base">Computer-controlled precision</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-8 sm:px-10 py-8 sm:py-10 shadow-xl border border-blue-200 transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl sm:text-4xl mb-4">🔨</div>
              <h3 className="font-bold text-blue-800 text-base sm:text-lg mb-2">Expert Assembly</h3>
              <p className="text-blue-600 text-sm sm:text-base">Professional craftsmanship</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-8 sm:px-10 py-8 sm:py-10 shadow-xl border border-blue-200 transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl sm:text-4xl mb-4">📐</div>
              <h3 className="font-bold text-blue-800 text-base sm:text-lg mb-2">Precision Planing</h3>
              <p className="text-blue-600 text-sm sm:text-base">Smooth, perfect surfaces</p>
            </div>
          </div>
        </div>

        {/* Featured Projects Preview */}
        {featuredProjects && featuredProjects.length > 0 && (
          <div className="animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-12 sm:mb-16 text-center">Featured Work</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {featuredProjects.slice(0, 3).map((project) => (
                <div
                  key={project._id}
                  className="group bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-blue-200 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl"
                >
                  {project.imageUrls && project.imageUrls.length > 0 && project.imageUrls[0] ? (
                    <div className="aspect-video overflow-hidden relative">
                      <img
                        src={project.imageUrls[0]}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Multiple images indicator */}
                      {project.imageUrls.length > 1 && (
                        <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-2 rounded-full text-sm">
                          +{project.imageUrls.length - 1} more
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center">
                      <div className="text-5xl text-blue-400">🪵</div>
                    </div>
                  )}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold rounded-full uppercase tracking-wide">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="px-2.5 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-[0.65rem] font-bold rounded-full">
                          ⭐ Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-blue-800 mb-3 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-blue-600 text-sm sm:text-base line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
