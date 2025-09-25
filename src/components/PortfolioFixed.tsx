import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { ImageModal } from "./ImageModal";

export function PortfolioFixed() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const projects = useQuery(api.projects.list, { category: selectedCategory as any });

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

  const categories = [
    { id: undefined, label: "All Items", icon: "🎯" },
    { id: "cnc", label: "CNC Machining", icon: "⚙️" },
    { id: "assembly", label: "Assembly", icon: "🔨" },
    { id: "cutting", label: "Cutting", icon: "🪚" },
    { id: "planing", label: "Planing", icon: "📐" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">
            Our Portfolio
          </h1>
          <p className="text-xl text-blue-700 max-w-3xl mx-auto">
            Discover our exceptional woodworking items, from precision CNC machining to expert assembly work.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id || "all"}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 flex items-center space-x-2 shadow-lg ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white transform scale-105 shadow-xl"
                  : "bg-white/80 backdrop-blur-sm text-blue-700 hover:bg-blue-100 border border-blue-200"
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Items Grid */}
        {projects === undefined ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📂</div>
            <h3 className="text-2xl font-bold text-blue-800 mb-2">No Items Yet</h3>
            <p className="text-blue-600">Items will appear here once they're added by an admin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project._id}
                className="group bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-blue-200 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl cursor-pointer"
                onClick={() => openImageModal(project)}
              >
                {/* Media Container */}
                <div className="aspect-video overflow-hidden relative">
                  {project.videoUrl ? (
                    <video
                      src={project.videoUrl}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      controls
                    />
                  ) : project.imageUrls && project.imageUrls.length > 0 ? (
                    <div className="relative">
                      {project.imageUrls[0] && (
                        <img
                          src={project.imageUrls[0]}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      )}

                      {/* Multiple images indicator */}
                      {project.imageUrls.length > 1 && (
                        <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded-full text-xs">
                          +{project.imageUrls.length - 1} more
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center">
                      <div className="text-6xl text-blue-400">🪵</div>
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold rounded-full uppercase tracking-wide shadow-lg">
                      {project.category}
                    </span>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-xs font-bold rounded-full uppercase tracking-wide shadow-lg">
                        ⭐ Featured
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-blue-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-blue-600 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-blue-200">
                    <p className="text-xs text-blue-500 font-medium">
                      Created {new Date(project._creationTime).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Image Modal */}
        {selectedProject && (
          <ImageModal
            images={selectedProject.imageUrls || []}
            currentIndex={currentImageIndex}
            isOpen={!!selectedProject}
            onClose={closeImageModal}
            onNext={nextImage}
            onPrevious={previousImage}
            title={selectedProject.title}
          />
        )}
      </div>
    </div>
  );
}
