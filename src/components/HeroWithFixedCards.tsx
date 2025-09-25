import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState, useEffect } from "react";
import { Eye, Heart, Share2, Star, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageCarousel } from "./ImageCarousel";

export function HeroWithFixedCards() {
  const featuredProjects = useQuery(api.projects.list, { featured: true });
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [likedProjects, setLikedProjects] = useState<Set<string>>(new Set());
  const [viewedProjects, setViewedProjects] = useState<Set<string>>(new Set());
  const [newComment, setNewComment] = useState<{text: string, rating: number}>({text: '', rating: 5});
  const [showCommentForm, setShowCommentForm] = useState(false);
  
  // Mutations
  const incrementLikes = useMutation(api.projects.incrementLikes);
  const incrementViews = useMutation(api.projects.incrementViews);
  const addComment = useMutation(api.projects.addComment);

  // Categories data for consistent styling
  const categories = [
    { id: "cnc", label: "CNC Designs", icon: "⚙️", color: "from-green-500 to-teal-600" },
    { id: "cnc_machine", label: "CNC Machine", icon: "🔧", color: "from-blue-500 to-indigo-600" },
    { id: "assembly", label: "Assembly", icon: "🔨", color: "from-orange-500 to-red-600" },
    { id: "edging_machine", label: "Edging Machine", icon: "📏", color: "from-purple-500 to-pink-600" },
    { id: "cutting_automatic_machine", label: "Cutting Automatic Machine", icon: "⚡", color: "from-blue-500 to-cyan-600" },
    { id: "cutting_manual_machine", label: "Cutting Manual Machine", icon: "✂️", color: "from-yellow-500 to-orange-600" },
    { id: "other", label: "Other", icon: "📦", color: "from-gray-500 to-gray-700" },
  ];

  // Get category info
  const getCategoryInfo = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId) || categories[0];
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

  // Simple image carousel component for modal
  const ModalImageCarousel = ({ 
    images, 
    currentIndex, 
    onPrevious, 
    onNext
  }: {
    images: string[];
    currentIndex: number;
    onPrevious: () => void;
    onNext: () => void;
  }) => {
    if (!images || images.length === 0) {
      return (
        <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center rounded-lg">
          <span className="text-6xl text-blue-400">🪵</span>
        </div>
      );
    }

    return (
      <div className="relative w-full h-64 sm:h-80 md:h-96 overflow-hidden rounded-lg">
        <img
          src={images[currentIndex]}
          alt={`Project image ${currentIndex + 1}`}
          className="w-full h-full object-cover"
        />
        
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPrevious();
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {images.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all ${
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

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-8 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-16">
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

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Main Hero Content - Restored the BOIS TECH title */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          {/* Ultra Stylish BOIS TECH Title */}
          <div className="relative mb-8 sm:mb-10">
            {/* Advanced floating particles with orbit */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`absolute w-2 h-2 rounded-full animate-elegant-float ${
                    i % 3 === 0 ? 'bg-blue-300' : i % 3 === 1 ? 'bg-blue-400' : 'bg-blue-500'
                  }`}
                  style={{
                    left: `${20 + (i * 15)}%`,
                    top: `${35 + (i % 2) * 30}%`,
                    animationDelay: `${i * 0.6}s`,
                    animationDuration: `${4 + i * 0.5}s`,
                  }}
                />
              ))}
              
              {/* Orbiting particles */}
              {[...Array(3)].map((_, i) => (
                <div
                  key={`orbit-${i}`}
                  className="absolute top-1/2 left-1/2 w-1 h-1 bg-blue-400 rounded-full animate-particle-orbit opacity-70"
                  style={{
                    animationDelay: `${i * 2.5}s`,
                    animationDuration: `${8 + i * 2}s`,
                  }}
                />
              ))}
              
              {/* Enhanced sparkles */}
              {[...Array(4)].map((_, i) => (
                <div
                  key={`spark-${i}`}
                  className="absolute w-1.5 h-1.5 bg-blue-500 rounded-full animate-diamond-sparkle opacity-80"
                  style={{
                    left: `${25 + (i * 20)}%`,
                    top: `${20 + (i * 25)}%`,
                    animationDelay: `${i * 0.8}s`,
                  }}
                />
              ))}
            </div>
            
            {/* Ultra Advanced Animated BOIS TECH Title */}
            <h1 className="relative group cursor-pointer inline-block animate-fade-in px-4">
              {/* Dynamic shadow with breath effect */}
              <span className="absolute inset-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold bg-gradient-to-r from-slate-400 via-slate-500 to-slate-600 bg-clip-text text-transparent transform translate-x-0.5 translate-y-0.5 opacity-20 group-hover:opacity-40 animate-breath-effect transition-all duration-700">
                Bois Tech
              </span>
              
              {/* Main title with sophisticated glow and morphing gradient */}
              <span className="relative text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold leading-tight bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800 bg-clip-text text-transparent hover:from-blue-600 hover:via-blue-500 hover:to-blue-700 animate-sophisticated-glow animate-morphing-gradient transition-all duration-700 transform group-hover:scale-105 group-hover:animate-wave-text">
                Bois Tech
              </span>
              
              {/* Enhanced shine with letter dance */}
              <span className="absolute inset-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold bg-gradient-to-r from-transparent via-white via-blue-100 to-transparent bg-clip-text text-transparent opacity-0 group-hover:opacity-40 transform translate-x-full group-hover:translate-x-0 transition-all duration-1200 animate-letter-dance">
                Bois Tech
              </span>
              
              {/* Premium floating overlay with advanced effects */}
              <span className="absolute inset-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold bg-gradient-to-r from-blue-500 via-blue-400 to-blue-600 bg-clip-text text-transparent opacity-0 group-hover:opacity-25 transform group-hover:animate-elegant-float transition-all duration-500">
                Bois Tech
              </span>
              
              {/* Ultra premium top layer with wave effect */}
              <span className="absolute inset-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold bg-gradient-to-r from-cyan-400 via-blue-300 to-indigo-400 bg-clip-text text-transparent opacity-0 group-hover:opacity-15 animate-wave-text transition-opacity duration-300" style={{animationDelay: '0.2s'}}>
                Bois Tech
              </span>
            </h1>
            
            {/* Ultra premium animated underline */}
            <div className="mt-4 mx-auto w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-70 group-hover:opacity-100 group-hover:w-40 group-hover:h-1 transition-all duration-700 animate-morphing-gradient"></div>
            
            {/* Advanced decorative animated elements */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 flex space-x-3 opacity-60">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-elegant-float" style={{animationDelay: '0s'}}></div>
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-wave-text" style={{animationDelay: '0.3s'}}></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-breath-effect" style={{animationDelay: '0.6s'}}></div>
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-diamond-sparkle" style={{animationDelay: '0.9s'}}></div>
            </div>
            
            {/* Bottom decorative line with advanced animation */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
              <div className="w-32 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-morphing-gradient opacity-50"></div>
              <div className="w-16 h-px bg-gradient-to-r from-blue-300 to-blue-500 animate-sophisticated-glow mt-1 mx-auto opacity-70"></div>
            </div>
          </div>
          
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-blue-700 mb-4 sm:mb-6 font-light animate-slide-up px-2" dir="rtl">
            تفصيل لامايكا - تقشيط
          </p>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-blue-600 mb-8 sm:mb-12 lg:mb-16 max-w-5xl mx-auto animate-slide-up-delay leading-relaxed px-4 sm:px-6" dir="rtl">
            مطابخ لامايكا - خزائن - ديكور
          </p>

          {/* Professional Image Carousel */}
          <div className="mb-8 sm:mb-12 max-w-6xl mx-auto">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-4 sm:p-6 shadow-2xl border border-blue-300">
              <ImageCarousel 
                images={[
                  "/carousel-images/WhatsApp Image 2025-09-25 at 4.56.30 PM(1).jpeg",
                  "/carousel-images/WhatsApp Image 2025-09-25 at 4.56.30 PM.jpeg",
                  "/carousel-images/WhatsApp Image 2025-09-25 at 4.56.31 PM(2).jpeg",
                  "/carousel-images/WhatsApp Image 2025-09-25 at 4.56.31 PM(3).jpeg",
                  "/carousel-images/WhatsApp Image 2025-09-25 at 4.56.31 PM.jpeg",
                  "/carousel-images/WhatsApp Image 2025-09-25 at 4.56.32 PM.jpeg",
                  "/carousel-images/WhatsApp Image 2025-09-25 at 4.59.52 PM(1).jpeg",
                  "/carousel-images/WhatsApp Image 2025-09-25 at 4.59.52 PM.jpeg"
                ]} 
                altText="Company Gallery" 
                className="h-64 sm:h-80 md:h-96"
              />
            </div>
          </div>

        </div>

        {/* Featured Projects Preview */}
        {featuredProjects && featuredProjects.length > 0 && (
          <div className="animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-800 mb-12 sm:mb-16 text-center px-4">Featured Work</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 max-w-6xl mx-auto">
              {featuredProjects.map((project, index) => {
                const categoryInfo = getCategoryInfo(project.category);
                const isLiked = likedProjects.has(project._id);
                
                return (
                  <div
                    key={project._id}
                    className="group bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-blue-200 hover:shadow-2xl cursor-pointer transition-all duration-500 hover:scale-105 animate-fade-in-up break-inside-avoid"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => handleProjectClick(project)}
                  >
                    {/* Media Container */}
                    <div className="aspect-video overflow-hidden relative">
                      {project.imageUrls && project.imageUrls.length > 0 && project.imageUrls[0] ? (
                        <div className="relative w-full h-full">
                          <img
                            src={project.imageUrls[0]}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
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
                              {project.imageUrls.map((_: any, idx: number) => (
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
                      ) : (
                        <div className="aspect-video bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center">
                          <div className="text-5xl text-blue-400">🪵</div>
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

                      {/* Like button */}
                      <div className="absolute top-4 right-20">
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
                      </div>

                      {/* Hover overlay with view icon */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                        <Eye className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-8">
                      <h3 className="text-xl sm:text-2xl font-bold text-blue-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-blue-600 text-sm sm:text-base leading-relaxed line-clamp-3 mb-4">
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
                        <div className="flex items-center space-x-2 text-blue-500">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(project._creationTime).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-1 text-blue-500">
                            <Eye className="w-4 h-4" />
                            <span>{project.views || 0}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-blue-500">
                            <Heart className="w-4 h-4" />
                            <span>{project.likes || 0}</span>
                          </div>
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
          </div>
        )}

        {/* Empty State */}
        {(!featuredProjects || featuredProjects.length === 0) && (
          <div className="text-center py-16 px-4">
            <div className="text-6xl sm:text-7xl md:text-8xl mb-6">🪵</div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-800 mb-4">No Featured Projects Yet</h3>
            <p className="text-base sm:text-lg md:text-xl text-blue-600">Featured projects will appear here once they're added to the portfolio.</p>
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
                <ModalImageCarousel
                  images={(selectedProject.imageUrls || []).filter((url: string | null): url is string => url !== null)}
                  currentIndex={currentImageIndex}
                  onPrevious={previousImage}
                  onNext={nextImage}
                />
                
                <div className="p-6 bg-gradient-to-br from-gray-50 to-white">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 flex-1">{selectedProject.title}</h2>
                    <div className="flex space-x-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(selectedProject._id);
                        }}
                        className={`p-2 rounded-full transition-colors ${
                          likedProjects.has(selectedProject._id) 
                            ? 'text-red-500 bg-red-100' 
                            : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                        }`}
                        aria-label={likedProjects.has(selectedProject._id) ? "Unlike project" : "Like project"}
                      >
                        <Heart className={`w-5 h-5 ${likedProjects.has(selectedProject._id) ? 'fill-current' : ''}`} />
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
                  
                  <div className="flex flex-wrap gap-3 mb-6">
                    <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm px-3 py-1 rounded-full shadow">
                      {selectedProject.category === 'cnc' ? 'CNC Designs' :
                       selectedProject.category === 'cnc_machine' ? 'CNC Machine' :
                       selectedProject.category === 'assembly' ? 'Assembly' :
                       selectedProject.category === 'edging_machine' ? 'Edging Machine' :
                       selectedProject.category === 'cutting_automatic_machine' ? 'Cutting Automatic Machine' :
                       selectedProject.category === 'cutting_manual_machine' ? 'Cutting Manual Machine' :
                       selectedProject.category === 'other' ? 'Other' :
                       selectedProject.category || "Uncategorized"}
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
    </section>
  );
}