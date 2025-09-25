import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState, useMemo, useEffect } from "react";
import { ImageModal } from "./ImageModal";
import { Search, Grid3X3, List, Calendar, Star, Filter, Eye, BarChart3, Layers, Heart, Share2 } from "lucide-react";

type ViewMode = 'grid' | 'masonry' | 'list';
type SortOption = 'newest' | 'oldest' | 'title' | 'category' | 'featured';

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<"cnc" | "cnc_machine" | "assembly" | "edging_machine" | "cutting_automatic_machine" | "cutting_manual_machine" | "other" | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<any>(undefined);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('masonry');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [likedProjects, setLikedProjects] = useState<Set<string>>(new Set());
  const projects = useQuery(api.projects.list, { category: selectedCategory });

  // Inject custom styles
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes blob {
        0% {
          transform: translate(0px, 0px) scale(1);
        }
        33% {
          transform: translate(30px, -50px) scale(1.1);
        }
        66% {
          transform: translate(-20px, 20px) scale(0.9);
        }
        100% {
          transform: translate(0px, 0px) scale(1);
        }
      }
      
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
        100% { transform: translateY(0px); }
      }
      
      .animate-blob {
        animation: blob 7s infinite;
      }
      
      .animate-float {
        animation: float 3s ease-in-out infinite;
      }
      
      .animation-delay-2000 {
        animation-delay: 2s;
      }
      
      .animation-delay-4000 {
        animation-delay: 4s;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const openImageModal = (project: any, imageIndex: number = 0) => {
    setSelectedProject(project);
    setCurrentImageIndex(imageIndex);
  };

  const closeImageModal = () => {
    setSelectedProject(undefined);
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

  const toggleLike = (projectId: string) => {
    setLikedProjects(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(projectId)) {
        newLiked.delete(projectId);
      } else {
        newLiked.add(projectId);
      }
      return newLiked;
    });
  };

  const categories = [
    { id: undefined as undefined, label: "All Items", icon: "🎯", color: "from-blue-500 to-purple-600" },
    { id: "cnc", label: "CNC Designs", icon: "⚙️", color: "from-green-500 to-teal-600" },
    { id: "cnc_machine", label: "CNC Machine", icon: "🔧", color: "from-blue-600 to-indigo-600" },
    { id: "assembly", label: "Assembly", icon: "🔨", color: "from-orange-500 to-red-600" },
    { id: "edging_machine", label: "Edging Machine", icon: "📏", color: "from-purple-500 to-pink-600" },
    { id: "cutting_automatic_machine", label: "Cutting Automatic Machine", icon: "⚡", color: "from-blue-500 to-cyan-600" },
    { id: "cutting_manual_machine", label: "Cutting Manual Machine", icon: "✂️", color: "from-yellow-500 to-orange-600" },
    { id: "other", label: "Other", icon: "📦", color: "from-gray-500 to-gray-700" },
  ];

  // Enhanced filtering and sorting logic
  const filteredAndSortedProjects = useMemo(() => {
    if (!projects) return [];
    
    let filtered = projects.filter(project => {
      const matchesSearch = searchTerm === '' || 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.category?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });

    // Sort projects
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b._creationTime).getTime() - new Date(a._creationTime).getTime();
        case 'oldest':
          return new Date(a._creationTime).getTime() - new Date(b._creationTime).getTime();
        case 'title':
          return a.title.localeCompare(b.title);
        case 'category':
          return (a.category || '').localeCompare(b.category || '');
        case 'featured':
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [projects, searchTerm, sortBy]);

  // Statistics
  const stats = useMemo(() => {
    if (!projects) return { total: 0, featured: 0, categories: 0 };
    
    const categorySet = new Set(projects.map(p => p.category).filter(Boolean));
    
    return {
      total: projects.length,
      featured: projects.filter(p => p.featured).length,
      categories: categorySet.size
    };
  }, [projects]);

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 px-3 sm:px-4 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header with Statistics */}
        <div className="text-center mb-8 sm:mb-12 relative">
          {/* Floating decorative elements */}
          <div className="absolute -top-10 left-10 w-16 h-16 rounded-full bg-blue-200 opacity-50 blur-xl animate-float"></div>
          <div className="absolute -top-5 right-20 w-12 h-12 rounded-full bg-purple-200 opacity-50 blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-10 left-1/4 w-8 h-8 rounded-full bg-indigo-200 opacity-50 blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
          
          <div className="mb-6 relative">
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute -top-8 right-1/4 w-32 h-32 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute -top-8 left-1/4 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent relative z-10 animate-pulse">
              Our Portfolio
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-6"></div>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto px-4 leading-relaxed relative z-10">
              Discover our exceptional woodworking craftsmanship, showcasing precision and artistry in every project.
            </p>
          </div>
          
          {/* Statistics Cards */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-3 group">
              <div className="p-2 bg-white/20 rounded-xl">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold text-2xl">{stats.total}</span>
                <span className="text-blue-100 block text-sm">Projects</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-3 group">
              <div className="p-2 bg-white/20 rounded-xl">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold text-2xl">{stats.featured}</span>
                <span className="text-yellow-100 block text-sm">Featured</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-teal-500 text-white px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-3 group">
              <div className="p-2 bg-white/20 rounded-xl">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold text-2xl">{stats.categories}</span>
                <span className="text-green-100 block text-sm">Categories</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Search and Filter Controls */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-gray-200 mb-8 hover:shadow-3xl transition-all duration-300">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search projects by title, description, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 shadow-inner"
            />
          </div>

          {/* Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">View:</span>
              <div className="flex bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                    viewMode === 'grid' ? 'bg-white text-blue-600 shadow-md' : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                  <span>Grid</span>
                </button>
                <button
                  onClick={() => setViewMode('masonry')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                    viewMode === 'masonry' ? 'bg-white text-blue-600 shadow-md' : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  <span>Masonry</span>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                    viewMode === 'list' ? 'bg-white text-blue-600 shadow-md' : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <List className="w-4 h-4" />
                  <span>List</span>
                </button>
              </div>
            </div>

            {/* Sort Options */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-4 py-2 bg-white border-2 border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-500 transition-all duration-300 shadow-inner"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title A-Z</option>
                <option value="category">Category</option>
                <option value="featured">Featured First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Enhanced Category Filter */}
        <div className="bg-white/60 backdrop-blur-lg rounded-3xl p-6 shadow-xl border border-gray-200 mb-8 transition-all duration-500 hover:shadow-2xl">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Categories
          </h3>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const isSelected = selectedCategory === category.id;
              const projectCount = projects?.filter(p => category.id === undefined || p.category === category.id).length || 0;
              
              return (
                <button
                  key={category.id || "all"}
                  onClick={() => setSelectedCategory(category.id as "cnc" | "cnc_machine" | "assembly" | "edging_machine" | "cutting_automatic_machine" | "cutting_manual_machine" | "other" | undefined)}
                  className={`group relative px-6 py-3 rounded-2xl font-medium transition-all duration-300 flex items-center space-x-3 overflow-hidden transform hover:-translate-y-1 ${
                    isSelected
                      ? `bg-gradient-to-r ${category.color} text-white shadow-2xl scale-105`
                      : "bg-white/80 text-gray-700 hover:bg-white hover:shadow-lg border-2 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {/* Background gradient animation */}
                  {!isSelected && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  )}
                  
                  <span className="text-xl relative z-10">{category.icon}</span>
                  <div className="flex flex-col items-start relative z-10">
                    <span className="text-sm font-bold">{category.label}</span>
                    <span className={`text-xs ${
                      isSelected ? 'text-white/80' : 'text-gray-500'
                    }`}>
                      {projectCount} {projectCount === 1 ? 'project' : 'projects'}
                    </span>
                  </div>
                  
                  {/* Selection indicator */}
                  {isSelected && (
                    <div className="absolute top-1 right-1 w-3 h-3 bg-white/30 rounded-full animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Enhanced Projects Display */}
        {projects === undefined ? (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-blue-500"></div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 animate-pulse"></div>
            </div>
          </div>
        ) : filteredAndSortedProjects.length === 0 ? (
          <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-3xl p-8">
            <div className="text-8xl mb-6 animate-bounce">🔍</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              {searchTerm ? 'No matching projects found' : 'No projects yet'}
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              {searchTerm 
                ? `Try adjusting your search term "${searchTerm}" or filters`
                : 'Projects will appear here once they\'re added by an admin.'
              }
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className={`transition-all duration-500 ${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'
              : viewMode === 'masonry'
              ? 'columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6'
              : 'space-y-6'
          }`}>
            {filteredAndSortedProjects.map((project, index) => {
              const categoryInfo = categories.find(cat => cat.id === project.category) || categories[0];
              const isLiked = likedProjects.has(project._id);
              
              if (viewMode === 'list') {
                return (
                  <div
                    key={project._id}
                    className="group bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-gray-200 hover:shadow-2xl cursor-pointer transition-all duration-500 hover:scale-[1.02] animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => openImageModal(project)}
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Image Section */}
                      <div className="md:w-1/3 aspect-video md:aspect-square overflow-hidden relative">
                        {project.videoUrl ? (
                          <video
                            src={project.videoUrl || undefined}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            controls={false}
                            poster={project.imageUrls?.[0] ?? undefined}
                          />
                        ) : project.imageUrls && project.imageUrls.length > 0 ? (
                          <div className="relative w-full h-full">
                            <img
                              src={project.imageUrls[0] ?? undefined}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            {/* Image Indicators */}
                            {project.imageUrls.length > 1 && (
                              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                                {project.imageUrls.map((_, idx) => (
                                  <div 
                                    key={idx} 
                                    className={`w-2 h-2 rounded-full transition-all ${
                                      idx === 0 ? 'bg-white w-6' : 'bg-white/50'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className={`w-full h-full bg-gradient-to-br ${categoryInfo.color} flex items-center justify-center`}>
                            <div className="text-6xl text-white/80">{categoryInfo.icon}</div>
                          </div>
                        )}
                        
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                          <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100" />
                        </div>
                      </div>
                      
                      {/* Content Section */}
                      <div className="flex-1 p-6 lg:p-8">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center space-x-3 mb-2">
                              <span className={`px-3 py-1 bg-gradient-to-r ${categoryInfo.color} text-white text-xs font-bold rounded-full uppercase tracking-wide shadow-lg`}>
                                {project.category === 'cnc' ? 'CNC Designs' :
                                 project.category === 'cnc_machine' ? 'CNC Machine' :
                                 project.category === 'assembly' ? 'Assembly' :
                                 project.category === 'edging_machine' ? 'Edging Machine' :
                                 project.category === 'cutting_automatic_machine' ? 'Cutting Automatic Machine' :
                                 project.category === 'cutting_manual_machine' ? 'Cutting Manual Machine' :
                                 project.category === 'other' ? 'Other' :
                                 project.category}
                              </span>
                              {project.featured && (
                                <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-xs font-bold rounded-full uppercase tracking-wide shadow-lg flex items-center space-x-1">
                                  <Star className="w-3 h-3" />
                                  <span>Featured</span>
                                </span>
                              )}
                            </div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                              {project.title}
                            </h3>
                          </div>
                          <div className="flex space-x-2">
                            {project.imageUrls && project.imageUrls.length > 1 && (
                              <div className="text-sm text-gray-500 flex items-center space-x-1">
                                <span>📸</span>
                                <span>{project.imageUrls.length} images</span>
                              </div>
                            )}
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleLike(project._id);
                              }}
                              className={`p-2 rounded-full transition-colors ${
                                isLiked 
                                  ? 'text-red-500 bg-red-50' 
                                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                              }`}
                            >
                              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 leading-relaxed text-lg mb-4">
                          {project.description}
                        </p>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(project._creationTime).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                // Share functionality would go here
                              }}
                              className="text-gray-400 hover:text-blue-500 transition-colors"
                            >
                              <Share2 className="w-4 h-4" />
                            </button>
                            <div className="text-blue-500 group-hover:text-blue-600 font-medium flex items-center">
                              View details
                              <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
              
              // Grid and Masonry views
              return (
                <div
                  key={project._id}
                  className={`group bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-gray-200 hover:shadow-2xl cursor-pointer transition-all duration-500 hover:scale-105 animate-fade-in-up break-inside-avoid mb-6 ${
                    viewMode === 'masonry' ? '' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => openImageModal(project)}
                >
                  {/* Enhanced Media Container with dynamic aspect ratio */}
                  <div className={`overflow-hidden relative ${
                    viewMode === 'masonry' 
                      ? project.imageUrls?.length > 0 ? 'aspect-auto' : 'aspect-video'
                      : 'aspect-video'
                  }`}>
                    {project.videoUrl ? (
                      <video
                        src={project.videoUrl || undefined}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        controls={false}
                        poster={project.imageUrls?.[0] ?? undefined}
                      />
                    ) : project.imageUrls && project.imageUrls.length > 0 ? (
                      <div className="relative">
                        {/* Multiple Images Carousel */}
                        <div className="relative w-full h-full">
                          <img
                            src={project.imageUrls[0] ?? undefined}
                            alt={project.title}
                            className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                              viewMode === 'masonry' ? 'h-auto' : 'h-full'
                            }`}
                            loading="lazy"
                          />
                          
                          {/* Image Indicators */}
                          {project.imageUrls.length > 1 && (
                            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                              {project.imageUrls.map((_, idx) => (
                                <div 
                                  key={idx} 
                                  className={`w-3 h-3 rounded-full transition-all ${
                                    idx === 0 ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'
                                  }`}
                                  aria-label={`View image ${idx + 1}`}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                        
                        {/* Enhanced multiple images indicator */}
                        {project.imageUrls.length > 1 && (
                          <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 backdrop-blur-sm">
                            <span>📸</span>
                            <span>{project.imageUrls.length} images</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className={`w-full bg-gradient-to-br ${categoryInfo.color} flex items-center justify-center ${
                        viewMode === 'masonry' ? 'h-48' : 'h-full'
                      }`}>
                        <div className="text-6xl text-white/80">{categoryInfo.icon}</div>
                      </div>
                    )}

                    {/* Enhanced Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 bg-gradient-to-r ${categoryInfo.color} text-white text-xs font-bold rounded-full uppercase tracking-wide shadow-lg backdrop-blur-sm flex items-center space-x-1`}>
                        <span>{categoryInfo.icon}</span>
                        <span className="max-w-[120px] truncate">
                          {project.category === 'cnc' ? 'CNC Designs' :
                           project.category === 'cnc_machine' ? 'CNC Machine' :
                           project.category === 'assembly' ? 'Assembly' :
                           project.category === 'edging_machine' ? 'Edging Machine' :
                           project.category === 'cutting_automatic_machine' ? 'Cutting Automatic Machine' :
                           project.category === 'cutting_manual_machine' ? 'Cutting Manual Machine' :
                           project.category === 'other' ? 'Other' :
                           project.category}
                        </span>
                      </span>
                    </div>

                    {/* Enhanced Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-xs font-bold rounded-full uppercase tracking-wide shadow-lg backdrop-blur-sm flex items-center space-x-1">
                          <Star className="w-3 h-3" />
                          <span>Featured</span>
                        </span>
                      </div>
                    )}

                    {/* Like and Share buttons */}
                    <div className="absolute top-4 right-20 flex flex-col space-y-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(project._id);
                        }}
                        className={`p-2 rounded-full backdrop-blur-sm transition-all ${
                          isLiked 
                            ? 'text-red-500 bg-white/80 shadow-lg' 
                            : 'text-white/80 bg-black/30 hover:text-red-400 hover:bg-black/50'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          // Share functionality would go here
                        }}
                        className="p-2 rounded-full backdrop-blur-sm text-white/80 bg-black/30 hover:text-blue-400 hover:bg-black/50 transition-all"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Hover overlay with view icon */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <Eye className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100" />
                    </div>
                  </div>

                  {/* Enhanced Content */}
                  <div className="p-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2 text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(project._creationTime).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLike(project._id);
                          }}
                          className={`transition-colors ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                        >
                          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                        </button>
                        <div className="text-blue-500 group-hover:text-blue-600 font-medium flex items-center">
                          View details
                          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Shimmer effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-1000 pointer-events-none"></div>
                </div>
              );
            })}
          </div>
        )}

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
      </div>
    </div>
  );
}