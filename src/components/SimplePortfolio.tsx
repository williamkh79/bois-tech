import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Eye, Heart, Share2, Star, Layers, BarChart3, Calendar, Search, Grid3X3, List, Filter } from "lucide-react";

type ViewMode = 'grid' | 'list';

export function SimplePortfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [likedProjects, setLikedProjects] = useState<Set<string>>(new Set());
  const [sharingProjectId, setSharingProjectId] = useState<string | null>(null); // Track which project is being shared
  const [viewedProjects, setViewedProjects] = useState<Set<string>>(new Set()); // Track which projects have been viewed
  const [newComment, setNewComment] = useState<{text: string, rating: number}>({text: '', rating: 5});
  const [showCommentForm, setShowCommentForm] = useState(false);
  
  const projects = useQuery(api.projects.list, selectedCategory ? { category: selectedCategory as any } : {});
  
  // Mutation hooks for updating likes and views
  const incrementLikes = useMutation(api.projects.incrementLikes);
  const incrementViews = useMutation(api.projects.incrementViews);
  const addComment = useMutation(api.projects.addComment);
  
  // Fetch all projects for category counts
  const allProjects = useQuery(api.projects.list, {});

  // Categories data
  const categories = [
    { id: undefined, label: "All Projects", icon: "🎯", color: "from-blue-500 to-purple-600" },
    { id: "cnc", label: "CNC Designs", icon: "⚙️", color: "from-green-500 to-teal-600" },
    { id: "cnc_machine", label: "CNC Machine", icon: "🔧", color: "from-blue-500 to-indigo-600" },
    { id: "assembly", label: "Assembly", icon: "🔨", color: "from-orange-500 to-red-600" },
    { id: "edging_machine", label: "Edging Machine", icon: "📏", color: "from-purple-500 to-pink-600" },
    { id: "cutting_automatic_machine", label: "Cutting Automatic Machine", icon: "⚡", color: "from-blue-500 to-cyan-600" },
    { id: "cutting_manual_machine", label: "Cutting Manual Machine", icon: "✂️", color: "from-yellow-500 to-orange-600" },
    { id: "other", label: "Other", icon: "📦", color: "from-gray-500 to-gray-700" },
  ];

  // Get category counts
  const getCategoryCount = (categoryId: string | undefined) => {
    if (!allProjects) return 0;
    if (categoryId === undefined) return allProjects.length;
    return allProjects.filter(p => p.category === categoryId).length;
  };

  // Toggle like functionality
  const toggleLike = (projectId: string) => {
    setLikedProjects(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(projectId)) {
        newLiked.delete(projectId);
      } else {
        newLiked.add(projectId);
        // Increment likes in database when liking
        incrementLikes({ id: projectId as any }).catch(console.error);
      }
      return newLiked;
    });
  };

  // Share functionality
  const shareProject = async (project: any) => {
    // Set sharing state
    setSharingProjectId(project._id);
    
    // Create a more meaningful share URL with project info
    const projectUrl = `${window.location.origin}${window.location.pathname}#project-${project._id}`;
    
    const shareData: {
      title: string;
      text: string | undefined;
      url: string;
    } = {
      title: `Check out this project: ${project.title}`,
      text: project.description,
      url: projectUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        console.log('Project shared successfully');
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(projectUrl);
        // Show visual feedback
        alert(`Link copied to clipboard!\n\nProject: ${project.title}\nURL: ${projectUrl}`);
        console.log('Link copied to clipboard');
      }
    } catch (err) {
      console.error('Error sharing:', err);
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(projectUrl);
        // Show visual feedback
        alert(`Link copied to clipboard!\n\nProject: ${project.title}\nURL: ${projectUrl}`);
        console.log('Link copied to clipboard as fallback');
      } catch (clipboardErr) {
        console.error('Error copying to clipboard:', clipboardErr);
        alert('Failed to share or copy link. Please try again.');
      }
    } finally {
      // Reset sharing state
      setSharingProjectId(null);
    }
  };

  // Filter projects based on search term
  const filteredProjects = projects ? projects.filter(project => {
    const matchesSearch = searchTerm === '' || 
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.category?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  }) : [];

  // Statistics
  const stats = {
    total: projects ? projects.length : 0,
    featured: projects ? projects.filter(p => p.featured).length : 0,
    categories: projects ? new Set(projects.map(p => p.category).filter(Boolean)).size : 0
  };

  // Render star rating
  const renderStarRating = (rating: number, size: number = 16) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'} w-${size/4} h-${size/4}`}
          />
        ))}
      </div>
    );
  };

  // Simple image carousel component
  const ImageCarousel = ({ 
    images, 
    currentIndex, 
    onPrevious, 
    onNext,
    showNavigation = true
  }: {
    images: string[];
    currentIndex: number;
    onPrevious: () => void;
    onNext: () => void;
    showNavigation?: boolean;
  }) => {
    if (!images || images.length === 0) {
      return (
        <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center rounded-lg">
          <span className="text-6xl text-blue-400">🪵</span>
        </div>
      );
    }

    return (
      <div className="relative w-full h-64 overflow-hidden rounded-lg">
        <img
          src={images[currentIndex]}
          alt={`Project image ${currentIndex + 1}`}
          className="w-full h-full object-cover"
        />
        
        {images.length > 1 && (
          <>
            {showNavigation && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPrevious();
                  }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNext();
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
            
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
              {images.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentIndex ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    );
  };

  // Handle project card click
  const handleProjectClick = (project: any) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setShowCommentForm(false);
    setNewComment({text: '', rating: 5});
    
    // Track view only once per session
    if (!viewedProjects.has(project._id)) {
      setViewedProjects(prev => new Set(prev).add(project._id));
      incrementViews({ id: project._id }).catch(console.error);
    }
  };

  // Handle modal close
  const closeModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    setShowCommentForm(false);
    setNewComment({text: '', rating: 5});
  };

  // Handle modal navigation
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

  // Handle adding a comment
  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject || !newComment.text.trim()) return;

    try {
      await addComment({
        projectId: selectedProject._id,
        text: newComment.text,
        rating: newComment.rating,
      });
      
      // Reset form
      setNewComment({text: '', rating: 5});
      setShowCommentForm(false);
      
      // Refresh the project data
      // In a real app, you might want to update the local state instead
    } catch (error) {
      console.error("Error adding comment:", error);
      alert("Failed to add comment. Please try again.");
    }
  };

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProject) return;
      
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft") {
        previousImage();
      } else if (e.key === "ArrowRight") {
        nextImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Custom styles for animations */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header with Statistics */}
        <div className="text-center mb-8 sm:mb-12 relative">
          {/* Floating decorative elements */}
          <div className="absolute -top-10 left-10 w-16 h-16 rounded-full bg-blue-200 opacity-50 blur-xl animate-float"></div>
          <div className="absolute -top-5 right-20 w-12 h-12 rounded-full bg-purple-200 opacity-50 blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-10 left-1/4 w-8 h-8 rounded-full bg-indigo-200 opacity-50 blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
          
          <div className="mb-6 relative">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
              Our Portfolio
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-6"></div>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto px-4 leading-relaxed">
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
              const projectCount = allProjects?.filter(p => category.id === undefined || p.category === category.id).length || 0;
              
              return (
                <button
                  key={category.id || "all"}
                  onClick={() => setSelectedCategory(category.id)}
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

        {/* Projects Grid */}
        {projects === undefined ? (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-blue-500"></div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 animate-pulse"></div>
            </div>
          </div>
        ) : filteredProjects.length === 0 ? (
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
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-6'
          }`}>
            {filteredProjects.map((project, index) => {
              const categoryInfo = categories.find(cat => cat.id === project.category) || categories[0];
              const isLiked = likedProjects.has(project._id);
              
              if (viewMode === 'list') {
                return (
                  <div
                    key={project._id}
                    className="group bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-gray-200 hover:shadow-2xl cursor-pointer transition-all duration-500 hover:scale-[1.02] animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => handleProjectClick(project)}
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Image Section */}
                      <div className="md:w-1/3 aspect-video md:aspect-square overflow-hidden relative">
                        {project.videoUrl ? (
                          <video
                            src={project.videoUrl}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            controls={false}
                            poster={project.imageUrls?.[0] ?? undefined}
                          />
                        ) : (
                          <div className="relative w-full h-full">
                            <ImageCarousel
                              images={(project.imageUrls || []).filter((url: string | null): url is string => url !== null)}
                              currentIndex={0}
                              onPrevious={() => {}}
                              onNext={() => {}}
                            />
                            {/* Image Indicators */}
                            {project.imageUrls && project.imageUrls.length > 1 && (
                              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                                {project.imageUrls.map((_, idx) => (
                                  <div 
                                    key={idx} 
                                    className={`w-3 h-3 rounded-full transition-all ${
                                      idx === 0 ? 'bg-white w-6' : 'bg-white/50'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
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
                                {categoryInfo.label}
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
                                  ? 'text-red-500 bg-red-100' 
                                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                              }`}
                              aria-label={isLiked ? "Unlike project" : "Like project"}
                            >
                              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 leading-relaxed text-lg mb-4 line-clamp-3">
                          {project.description}
                        </p>
                        
                        {/* Rating display */}
                        {project.averageRating > 0 && (
                          <div className="flex items-center mb-3">
                            <div className="flex items-center mr-2">
                              {renderStarRating(project.averageRating, 16)}
                            </div>
                            <span className="text-sm text-gray-600">
                              {project.averageRating.toFixed(1)} ({project.totalRatings} ratings)
                            </span>
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(project._creationTime).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-1">
                              <Eye className="w-4 h-4" />
                              <span>{project.views || 0}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Heart className="w-4 h-4" />
                              <span>{project.likes || 0}</span>
                            </div>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                shareProject(project);
                              }}
                              className="text-gray-400 hover:text-blue-500 transition-colors p-2 rounded-full hover:bg-blue-50"
                              aria-label="Share project"
                              disabled={sharingProjectId === project._id}
                            >
                              {sharingProjectId === project._id ? (
                                <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                              ) : (
                                <Share2 className="w-4 h-4" />
                              )}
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
              
              // Grid view
              return (
                <div
                  key={project._id}
                  className="group bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-gray-200 hover:shadow-2xl cursor-pointer transition-all duration-500 hover:scale-105 animate-fade-in-up break-inside-avoid mb-6"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => handleProjectClick(project)}
                >
                  {/* Media Container */}
                  <div className="aspect-video overflow-hidden relative">
                    {project.videoUrl ? (
                      <video
                        src={project.videoUrl}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        controls={false}
                        poster={project.imageUrls?.[0] ?? undefined}
                      />
                    ) : (
                      <div className="relative">
                        <ImageCarousel
                          images={(project.imageUrls || []).filter((url: string | null): url is string => url !== null)}
                          currentIndex={0}
                          onPrevious={() => {}}
                          onNext={() => {}}
                        />
                        
                        {/* Enhanced multiple images indicator */}
                        {project.imageUrls && project.imageUrls.length > 1 && (
                          <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 backdrop-blur-sm">
                            <span>📸</span>
                            <span>{project.imageUrls.length} images</span>
                          </div>
                        )}
                        
                        {/* Image Indicators */}
                        {project.imageUrls && project.imageUrls.length > 1 && (
                          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                            {project.imageUrls.map((_, idx) => (
                              <div 
                                key={idx} 
                                className={`w-3 h-3 rounded-full transition-all ${
                                  idx === 0 ? 'bg-white w-6' : 'bg-white/50'
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Enhanced Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 bg-gradient-to-r ${categoryInfo.color} text-white text-xs font-bold rounded-full uppercase tracking-wide shadow-lg backdrop-blur-sm flex items-center space-x-1`}>
                        <span>{categoryInfo.icon}</span>
                        <span className="whitespace-nowrap">
                          {categoryInfo.label}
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
                        aria-label={isLiked ? "Unlike project" : "Like project"}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          shareProject(project);
                        }}
                        className="p-2 rounded-full backdrop-blur-sm text-white/80 bg-black/30 hover:text-blue-400 hover:bg-black/50 transition-all"
                        aria-label="Share project"
                        disabled={sharingProjectId === project._id}
                      >
                        {sharingProjectId === project._id ? (
                          <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Share2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Hover overlay with view icon */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <Eye className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Rating display */}
                    {project.averageRating > 0 && (
                      <div className="flex items-center mb-3">
                        <div className="flex items-center mr-2">
                          {renderStarRating(project.averageRating, 16)}
                        </div>
                        <span className="text-sm text-gray-600">
                          {project.averageRating.toFixed(1)} ({project.totalRatings} ratings)
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2 text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(project._creationTime).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1 text-gray-500">
                          <Eye className="w-4 h-4" />
                          <span>{project.views || 0}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-500">
                          <Heart className="w-4 h-4" />
                          <span>{project.likes || 0}</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLike(project._id);
                          }}
                          className={`transition-colors ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                          aria-label={isLiked ? "Unlike project" : "Like project"}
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
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <div 
              className="relative max-w-4xl w-full max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white/20 text-white p-2 rounded-full hover:bg-white/30 transition-colors z-10 backdrop-blur-sm"
                aria-label="Close modal"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <ImageCarousel
                  images={(selectedProject.imageUrls || []).filter((url: string | null): url is string => url !== null)}
                  currentIndex={currentImageIndex}
                  onPrevious={previousImage}
                  onNext={nextImage}
                  showNavigation={true}
                />
                
                <div className="p-6 bg-gradient-to-br from-gray-50 to-white">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 flex-1">{selectedProject.title}</h2>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => toggleLike(selectedProject._id)}
                        className={`p-2 rounded-full transition-colors ${
                          likedProjects.has(selectedProject._id) 
                            ? 'text-red-500 bg-red-100' 
                            : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                        }`}
                        aria-label={likedProjects.has(selectedProject._id) ? "Unlike project" : "Like project"}
                      >
                        <Heart className={`w-5 h-5 ${likedProjects.has(selectedProject._id) ? 'fill-current' : ''}`} />
                      </button>
                      <button 
                        onClick={() => {
                          shareProject(selectedProject);
                        }}
                        className="p-2 rounded-full text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                        aria-label="Share project"
                        disabled={sharingProjectId === selectedProject?._id}
                      >
                        {sharingProjectId === selectedProject?._id ? (
                          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Share2 className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{selectedProject.description}</p>
                  
                  {/* Rating display in modal */}
                  {selectedProject.averageRating > 0 && (
                    <div className="flex items-center mb-4 p-3 bg-yellow-50 rounded-lg">
                      <div className="flex items-center mr-3">
                        {renderStarRating(selectedProject.averageRating, 20)}
                      </div>
                      <span className="font-medium">
                        {selectedProject.averageRating.toFixed(1)} average rating from {selectedProject.totalRatings} review{selectedProject.totalRatings !== 1 ? 's' : ''}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex flex-wrap gap-3">
                    <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm px-3 py-1 rounded-full shadow">
                      {selectedProject.category || "Uncategorized"}
                    </span>
                    {selectedProject.featured && (
                      <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-sm px-3 py-1 rounded-full flex items-center shadow">
                        <Star className="w-4 h-4 mr-1" />
                        Featured
                      </span>
                    )}
                    <span className="bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded-full flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(selectedProject._creationTime).toLocaleDateString()}
                    </span>
                    <span className="bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded-full flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      <span>{selectedProject.views || 0} views</span>
                    </span>
                    <span className="bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded-full flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      <span>{selectedProject.likes || 0} likes</span>
                    </span>
                    {selectedProject.imageUrls && selectedProject.imageUrls.length > 1 && (
                      <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm px-3 py-1 rounded-full flex items-center shadow">
                        <span>📸</span>
                        <span className="ml-1">{selectedProject.imageUrls.length} images</span>
                      </span>
                    )}
                  </div>
                  
                  {/* Comments section */}
                  <div className="border-t border-gray-200 pt-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-gray-800">Customer Reviews</h3>
                      <button
                        onClick={() => setShowCommentForm(!showCommentForm)}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                      >
                        {showCommentForm ? 'Cancel' : 'Add Review'}
                      </button>
                    </div>
                    
                    {/* Add comment form */}
                    {showCommentForm && (
                      <form onSubmit={handleAddComment} className="mb-6 p-4 bg-gray-50 rounded-lg">
                        <div className="mb-3">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                          <div className="flex items-center">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setNewComment({...newComment, rating: star})}
                                className="focus:outline-none"
                              >
                                <Star
                                  className={`${star <= newComment.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'} w-6 h-6`}
                                />
                              </button>
                            ))}
                            <span className="ml-2 text-sm text-gray-600">{newComment.rating} star{newComment.rating !== 1 ? 's' : ''}</span>
                          </div>
                        </div>
                        
                        <div className="mb-3">
                          <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
                          <textarea
                            id="comment"
                            value={newComment.text}
                            onChange={(e) => setNewComment({...newComment, text: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Share your experience with this project..."
                            required
                          />
                        </div>
                        
                        <button
                          type="submit"
                          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                        >
                          Submit Review
                        </button>
                      </form>
                    )}
                    
                    {/* Comments list */}
                    <div className="space-y-4">
                      {selectedProject.comments && selectedProject.comments.length > 0 ? (
                        selectedProject.comments.map((comment: any) => (
                          <div key={comment.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                            <div className="flex items-start">
                              <div className="flex-shrink-0 mr-3">
                                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                                  {comment.userName.charAt(0).toUpperCase()}
                                </div>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-medium text-gray-900">{comment.userName}</h4>
                                  <span className="text-sm text-gray-500">
                                    {new Date(comment.timestamp).toLocaleDateString()}
                                  </span>
                                </div>
                                {comment.rating && (
                                  <div className="flex items-center mt-1">
                                    {renderStarRating(comment.rating, 16)}
                                  </div>
                                )}
                                <p className="mt-2 text-gray-700">{comment.text}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-center py-4">No reviews yet. Be the first to review this project!</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
