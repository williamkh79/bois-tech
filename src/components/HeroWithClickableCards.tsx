import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { ImageModal } from "./ImageModal";

export function HeroWithClickableCards() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const featuredProjects = useQuery(api.projects.list, { featured: true });

  const openImageModal = (project: any, imageIndex: number = 0) => {
    setSelectedProject(project);
    setCurrentImageIndex(imageIndex);
  };

  const closeImageModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedProject && selectedProject.imageUrls) {
      setCurrentImageIndex((prev) =>
        prev === selectedProject.imageUrls.length - 1 ? 0 : prev + 1
      );
    }
  };

  const previousImage = () => {
    if (selectedProject && selectedProject.imageUrls) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.imageUrls.length - 1 : prev - 1
      );
    }
  };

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
            Professional Wood Processing
          </p>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-600 mb-12 sm:mb-16 max-w-5xl mx-auto animate-slide-up-delay leading-relaxed px-6">
            Expert craftsmanship meets modern technology. From precision cutting to custom assembly, we bring your wood projects to life with unmatched quality and attention to detail.
          </p>

          {/* Professional Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 sm:mb-20">
            {/* Precision Cutting */}
            <div className="group relative bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-blue-200/50 dark:border-slate-700/50 transform hover:scale-[1.02] hover:-translate-y-2 transition-all duration-500 hover:shadow-blue-500/20 hover:shadow-2xl overflow-hidden">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-cyan-50/30 dark:from-slate-800/50 dark:to-slate-700/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  🪚
                </div>
                <h3 className="font-bold text-blue-800 dark:text-blue-200 text-lg mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors duration-300">
                  Precision Cutting
                </h3>
                <p className="text-blue-600 dark:text-blue-300 text-sm leading-relaxed group-hover:text-blue-700 dark:group-hover:text-blue-200 transition-colors duration-300">
                  Expert precision cutting services for all wood types with state-of-the-art equipment
                </p>
                
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
              </div>
            </div>

            {/* CNC Machining */}
            <div className="group relative bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-blue-200/50 dark:border-slate-700/50 transform hover:scale-[1.02] hover:-translate-y-2 transition-all duration-500 hover:shadow-green-500/20 hover:shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-emerald-50/30 dark:from-slate-800/50 dark:to-slate-700/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  ⚙️
                </div>
                <h3 className="font-bold text-blue-800 dark:text-blue-200 text-lg mb-3 group-hover:text-green-600 dark:group-hover:text-green-300 transition-colors duration-300">
                  CNC Machining
                </h3>
                <p className="text-blue-600 dark:text-blue-300 text-sm leading-relaxed group-hover:text-green-700 dark:group-hover:text-green-200 transition-colors duration-300">
                  Advanced CNC machining for complex designs and perfect finishing
                </p>
                
                <div className="absolute top-4 right-4 w-2 h-2 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
              </div>
            </div>

            {/* Expert Assembly */}
            <div className="group relative bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-blue-200/50 dark:border-slate-700/50 transform hover:scale-[1.02] hover:-translate-y-2 transition-all duration-500 hover:shadow-purple-500/20 hover:shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-violet-50/30 dark:from-slate-800/50 dark:to-slate-700/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  🔨
                </div>
                <h3 className="font-bold text-blue-800 dark:text-blue-200 text-lg mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors duration-300">
                  Expert Assembly
                </h3>
                <p className="text-blue-600 dark:text-blue-300 text-sm leading-relaxed group-hover:text-purple-700 dark:group-hover:text-purple-200 transition-colors duration-300">
                  Professional assembly services with meticulous attention to detail
                </p>
                
                <div className="absolute top-4 right-4 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
              </div>
            </div>

            {/* Precision Planing */}
            <div className="group relative bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-blue-200/50 dark:border-slate-700/50 transform hover:scale-[1.02] hover:-translate-y-2 transition-all duration-500 hover:shadow-orange-500/20 hover:shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 to-amber-50/30 dark:from-slate-800/50 dark:to-slate-700/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  📐
                </div>
                <h3 className="font-bold text-blue-800 dark:text-blue-200 text-lg mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-300 transition-colors duration-300">
                  Precision Planing
                </h3>
                <p className="text-blue-600 dark:text-blue-300 text-sm leading-relaxed group-hover:text-orange-700 dark:group-hover:text-orange-200 transition-colors duration-300">
                  High-precision planing for smooth, perfectly finished surfaces
                </p>
                
                <div className="absolute top-4 right-4 w-2 h-2 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Projects Preview */}
        {featuredProjects && featuredProjects.length > 0 && (
          <div className="animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 dark:text-blue-200 mb-12 sm:mb-16 text-center">
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 max-w-6xl mx-auto">
              {featuredProjects.slice(0, 3).map((project) => (
                <div
                  key={project._id}
                  className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-blue-200 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl overflow-hidden cursor-pointer"
                  onClick={() => openImageModal(project)}
                >
                  {/* Image Container */}
                  <div className="relative">
                    {project.imageUrls && project.imageUrls.length > 0 && project.imageUrls[0] ? (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={project.imageUrls[0]}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {/* Multiple images indicator */}
                        {project.imageUrls.length > 1 && (
                          <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-2 rounded-full text-sm backdrop-blur-sm">
                            +{project.imageUrls.length - 1} more
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="aspect-video bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center">
                        <div className="text-5xl text-blue-400">🪵</div>
                      </div>
                    )}
                  </div>

                  {/* Content Container */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-4">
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
                    <p className="text-blue-600 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {(!featuredProjects || featuredProjects.length === 0) && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🪵</div>
            <h3 className="text-2xl font-bold text-blue-800 dark:text-blue-200 mb-2">
              No Featured Projects Yet
            </h3>
            <p className="text-blue-600 dark:text-blue-300">
              Check back soon for our amazing wood projects!
            </p>
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedProject && (
        <ImageModal
          images={selectedProject.imageUrls || []}
          currentIndex={currentImageIndex}
          isOpen={!!selectedProject}
          onClose={closeImageModal}
          title={selectedProject.title}
        />
      )}
    </section>
  );
}
