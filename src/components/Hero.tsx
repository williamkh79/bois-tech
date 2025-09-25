import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function Hero() {
  const featuredProjects = useQuery(api.projects.list, { featured: true });

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-white to-slate-100" style={{background: 'linear-gradient(to bottom right, rgba(59, 130, 246, 0.2), #ffffff, #f8fafc)'}}>
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2379bcd4' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-20 animate-float-up-smooth"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Enhanced Main Hero Content */}
        <div className="mb-16">
          {/* Enhanced Bois Tech Title */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold mb-8 sm:mb-10 bg-gradient-to-r from-purple-700 via-pink-600 to-red-600 bg-clip-text text-transparent leading-tight relative perspective-1500 animate-3d-rotate">
            {/* Multi-layered text effect */}
            <span className="relative inline-block">
              {/* Main gradient text with advanced effects */}
              <span
                className="bg-gradient-to-r from-purple-700 via-pink-600 to-red-600 bg-clip-text text-transparent animate-gradient-shift bg-[length:400%_400%] relative z-10 transform-gpu transition-transform duration-1000 hover:rotate-y-12 hover:scale-110"
                style={{
                  background: 'linear-gradient(45deg, #7e22ce, #ec4899, #ef4444)',
                  backgroundSize: '400% 400%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  animation: 'gradient-shift 4s ease-in-out infinite'
                }}
              >
                Bois Tech
              </span>

              {/* Glow effect layer */}
              <span
                className="absolute inset-0 bg-gradient-to-r from-purple-700 via-pink-600 to-red-600 bg-clip-text text-transparent animate-text-glow opacity-80 blur-2xl"
                style={{
                  background: 'linear-gradient(45deg, #7e22ce, #ec4899, #ef4444)',
                  backgroundSize: '400% 400%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  animation: 'text-glow 3s ease-in-out infinite alternate'
                }}
              >
                Bois Tech
              </span>

              {/* Shimmer effect layer */}
              <span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent bg-clip-text text-transparent animate-text-shimmer bg-[length:200%_100%]"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)',
                  backgroundSize: '200% 100%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text'
                }}
              >
                Bois Tech
              </span>

              {/* 3D depth effect */}
              <span
                className="absolute inset-0 bg-gradient-to-r from-purple-900 via-pink-900 to-red-900 bg-clip-text text-transparent opacity-60 blur-2xl transform translate-x-1 translate-y-1"
                style={{
                  background: 'linear-gradient(45deg, #5b21b6, #be185d, #b91c1c)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text'
                }}
              >
                Bois Tech
              </span>
            </span>

            {/* Animated particles around the title */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-float-up opacity-60"
                  style={{
                    left: `${5 + Math.random() * 90}%`,
                    top: `${5 + Math.random() * 90}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${2 + Math.random() * 2}s`,
                  }}
                />
              ))}
            </div>
          </h1>

          {/* Enhanced subtitle with effects */}
          <p className="text-2xl md:text-3xl text-primary-700 mb-4 font-light animate-slide-up relative" style={{color: 'var(--color-primary-dark)'}}>
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                Precision Wood Craftsmanship
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent opacity-50 blur-sm">
                Precision Wood Craftsmanship
              </span>
            </span>
          </p>

          <p className="text-lg md:text-xl text-primary-600 mb-8 max-w-3xl mx-auto animate-slide-up-delay relative" style={{color: 'var(--color-primary)'}}>
            <span className="relative">
              Expert wood cutting, planing, assembly, and CNC machining services.
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent animate-text-shimmer bg-[length:200%_100%]">
                Expert wood cutting, planing, assembly, and CNC machining services.
              </span>
            </span>
            <br />
            <span className="text-base md:text-lg opacity-90">
              Transforming raw timber into masterpieces with cutting-edge technology and traditional craftsmanship.
            </span>
          </p>

          {/* Enhanced service cards */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { icon: '🪚', title: 'Precision Cutting', desc: 'Advanced cutting techniques' },
              { icon: '🔧', title: 'CNC Machining', desc: 'Computer-controlled precision' },
              { icon: '🔨', title: 'Expert Assembly', desc: 'Professional craftsmanship' },
              { icon: '📐', title: 'Precision Planing', desc: 'Smooth, perfect surfaces' }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-xl border border-primary-200 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl group relative overflow-hidden"
                style={{borderColor: 'var(--color-primary-light)'}}
              >
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>

                <div className="text-3xl mb-2 relative z-10">{service.icon}</div>
                <h3 className="font-bold text-primary-800 relative z-10" style={{color: 'var(--color-primary)'}}>
                  {service.title}
                </h3>
                <p className="text-primary-600 text-sm relative z-10" style={{color: 'var(--color-primary-dark)'}}>
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Featured Projects Preview */}
        {featuredProjects && featuredProjects.length > 0 && (
          <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-primary-800 mb-8 relative" style={{color: 'var(--color-primary)'}}>
              <span className="relative">
                Featured Work
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent opacity-30 blur-sm">
                  Featured Work
                </span>
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.slice(0, 3).map((project) => (
                <div
                  key={project._id}
                  className="group bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-primary-200 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl relative"
                  style={{borderColor: 'var(--color-primary-light)'}}
                >
                  {/* Shimmer effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-1000 z-10"></div>

                  {project.imageUrls && project.imageUrls.length > 0 && project.imageUrls[0] ? (
                    <div className="aspect-video overflow-hidden relative">
                      <img
                        src={project.imageUrls[0]}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Multiple images indicator */}
                      {project.imageUrls.length > 1 && (
                        <div className="absolute top-3 right-3 bg-black/50 text-white px-2 py-1 rounded-full text-xs backdrop-blur-sm">
                          +{project.imageUrls.length - 1} more
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="aspect-video bg-gradient-to-br from-primary-100 to-slate-100 flex items-center justify-center" style={{background: 'linear-gradient(to bottom right, rgba(59, 130, 246, 0.2), #f8fafc)'}}>
                      <div className="text-4xl text-primary-400" style={{color: 'var(--color-primary)'}}>🪵</div>
                    </div>
                  )}
                  <div className="p-6 relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-3 py-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold rounded-full uppercase tracking-wide" style={{background: 'linear-gradient(to right, var(--color-primary-light), var(--color-primary))'}}>
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-[0.65rem] font-bold rounded-full">
                          ⭐ Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-primary-800 mb-2 group-hover:text-primary-600 transition-colors" style={{color: 'var(--color-primary)'}}>
                      {project.title}
                    </h3>
                    <p className="text-primary-600 text-sm line-clamp-2" style={{color: 'var(--color-primary-dark)'}}>
                      {project.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
