import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { ImageUploader } from "./ImageUploader";

export function AdminPanel() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<"cnc" | "cnc_machine" | "assembly" | "edging_machine" | "cutting_automatic_machine" | "cutting_manual_machine" | "other">("cnc");
  const [featured, setFeatured] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [uploadedImageIds, setUploadedImageIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const generateUploadUrl = useMutation(api.projects.generateUploadUrl);
  const createProject = useMutation(api.projects.create);
  const deleteProject = useMutation(api.projects.deleteProject);
  const updateProject = useMutation(api.projects.updateProject);
  const projects = useQuery(api.projects.list, {});
  const visitorCount = useQuery(api.visitors.getVisitorCount);
  const resetVisitorCount = useMutation(api.visitors.resetVisitorCount);

  // Filter projects based on search and category
  const filteredProjects = projects ? projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || project.category === filterCategory;
    return matchesSearch && matchesCategory;
  }) : [];

  // Get unique categories for filter (only cnc and assembly)
  const categories = ["all", "cnc", "cnc_machine", "assembly", "edging_machine", "cutting_automatic_machine", "cutting_manual_machine", "other"];

  // Handle image upload completion
  const handleImagesUploaded = (storageIds: string[]) => {
    setUploadedImageIds(prev => [...prev, ...storageIds]);
  };

  const handleResetVisitorCount = async () => {
    if (!confirm("Are you sure you want to reset the visitor counter?")) return;
    
    try {
      await resetVisitorCount();
      toast.success("Visitor counter reset successfully!");
    } catch (error) {
      console.error("Error resetting visitor counter:", error);
      toast.error("Failed to reset visitor counter");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (uploadedImageIds.length === 0) {
      toast.error("Please upload at least one image");
      return;
    }

    setIsUploading(true);
    try {
      let videoId;

      // Upload video if selected
      if (videoInputRef.current?.files?.[0]) {
        const videoFile = videoInputRef.current.files[0];
        const videoUploadUrl = await generateUploadUrl();
        const videoResult = await fetch(videoUploadUrl, {
          method: "POST",
          headers: { "Content-Type": videoFile.type },
          body: videoFile,
        });
        const videoJson = await videoResult.json();
        if (!videoResult.ok) {
          throw new Error(`Video upload failed: ${JSON.stringify(videoJson)}`);
        }
        videoId = videoJson.storageId;
      }

      // Create project with uploaded image IDs
      await createProject({
        title,
        description,
        category,
        featured,
        imageIds: uploadedImageIds as any,
        videoId,
      });

      // Reset form
      setTitle("");
      setDescription("");
      setCategory("cnc");
      setFeatured(false);
      setUploadedImageIds([]);
      if (videoInputRef.current) videoInputRef.current.value = "";
      setShowAddForm(false);

      toast.success("Project created successfully!");
    } catch (error) {
      console.error("Error creating project:", error);
      toast.error("Failed to create project");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (projectId: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    try {
      await deleteProject({ id: projectId as any });
      toast.success("Item deleted successfully!");
    } catch (error) {
      console.error("Error deleting item:", error);
      toast.error("Failed to delete item");
    }
  };

  const handleEdit = (project: any) => {
    setEditingItem(project);
    setTitle(project.title);
    setDescription(project.description);
    setCategory(project.category);
    setFeatured(project.featured);
    setShowAddForm(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    if (!title.trim() || !description.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsUploading(true);
    try {
      // Preserve existing image URLs and add new ones
      let imageUrls = [...(editingItem.imageUrls || [])];
      
      // If there's an old single imageId, add it to the array
      if (editingItem.imageId && !imageUrls.includes(editingItem.imageId)) {
        imageUrls.push(editingItem.imageId);
      }

      // Add newly uploaded images
      if (uploadedImageIds.length > 0) {
        imageUrls = [...imageUrls, ...uploadedImageIds];
      }

      let videoId = editingItem.videoId;

      // Upload new video if selected
      if (videoInputRef.current?.files?.[0]) {
        const videoFile = videoInputRef.current.files[0];
        const videoUploadUrl = await generateUploadUrl();
        const videoResult = await fetch(videoUploadUrl, {
          method: "POST",
          headers: { "Content-Type": videoFile.type },
          body: videoFile,
        });
        const videoJson = await videoResult.json();
        if (!videoResult.ok) {
          throw new Error(`Video upload failed: ${JSON.stringify(videoJson)}`);
        }
        videoId = videoJson.storageId;
      }

      // Update project with all image URLs
      await updateProject({
        id: editingItem._id,
        title,
        description,
        category,
        featured,
        imageIds: imageUrls.length > 0 ? imageUrls as any : undefined,
        videoId,
      });

      // Reset form
      setTitle("");
      setDescription("");
      setCategory("cnc");
      setFeatured(false);
      setUploadedImageIds([]);
      if (imageInputRef.current) imageInputRef.current.value = "";
      if (videoInputRef.current) videoInputRef.current.value = "";
      setShowAddForm(false);
      setEditingItem(null);

      toast.success("Item updated successfully!");
    } catch (error) {
      console.error("Error updating item:", error);
      toast.error("Failed to update item");
    } finally {
      setIsUploading(false);
    }
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setTitle("");
    setDescription("");
    setCategory("cnc");
    setFeatured(false);
    setUploadedImageIds([]);
    if (imageInputRef.current) imageInputRef.current.value = "";
    if (videoInputRef.current) videoInputRef.current.value = "";
    setShowAddForm(false);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 relative">
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 mt-6">Admin Dashboard</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Manage your portfolio items with ease and precision</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-white/20 rounded-lg mr-4 backdrop-blur-sm">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14-4H9m10-4H7" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-blue-100">Total Projects</p>
                <p className="text-2xl font-bold text-white">{projects?.length || 0}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-white/20 rounded-lg mr-4 backdrop-blur-sm">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-green-100">Featured</p>
                <p className="text-2xl font-bold text-white">
                  {projects?.filter(p => p.featured).length || 0}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-white/20 rounded-lg mr-4 backdrop-blur-sm">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-purple-100">Categories</p>
                <p className="text-2xl font-bold text-white">2</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-white/20 rounded-lg mr-4 backdrop-blur-sm">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-amber-100">Website Visitors</p>
                <p className="text-2xl font-bold text-white">
                  {visitorCount?.toLocaleString() || "0"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Visitor Counter Actions */}
        <div className="flex justify-center mb-8">
          <button
            onClick={handleResetVisitorCount}
            className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-medium rounded-xl hover:from-red-600 hover:to-red-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Reset Visitor Counter
          </button>
        </div>

        {/* Add Item Button */}
        <div className="text-center mb-8">
          <button
            onClick={() => {
              if (showAddForm) {
                cancelEdit();
              } else {
                setShowAddForm(true);
              }
            }}
            className="relative overflow-hidden bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-4 px-8 rounded-2xl hover:from-blue-600 hover:to-purple-700 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 duration-300 group"
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>{showAddForm ? "Cancel" : "Add New Item"}</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add/Edit Item Form */}
          <div className="lg:col-span-1">
            {showAddForm && (
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-xl border border-gray-200 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {editingItem ? "Edit Item" : "Create New Item"}
                  </h2>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                </div>

                <form onSubmit={editingItem ? handleUpdate : handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center space-x-2">
                      <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                      <span>Item Name *</span>
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                      placeholder="Enter item name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center space-x-2">
                      <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                      </svg>
                      <span>Description *</span>
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300 resize-none"
                      placeholder="Describe the item"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center space-x-2">
                      <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                      </svg>
                      <span>Category *</span>
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                    >
                      <option value="cnc">CNC Designs</option>
                      <option value="cnc_machine">CNC Machine</option>
                      <option value="assembly">Assembly</option>
                      <option value="edging_machine">Edging Machine</option>
                      <option value="cutting_automatic_machine">Cutting Automatic Machine</option>
                      <option value="cutting_manual_machine">Cutting Manual Machine</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Images *
                    </label>
                    <ImageUploader
                      onImagesUploaded={handleImagesUploaded}
                      maxImages={10}
                      maxFileSize={10}
                      className="mb-4"
                    />
                    
                    {/* Show existing images when editing */}
                    {editingItem && (editingItem.imageUrls || (editingItem.imageId ? [editingItem.imageId] : [])).length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Current Images:</p>
                        <div className="flex flex-wrap gap-2">
                          {(editingItem.imageUrls || (editingItem.imageId ? [editingItem.imageId] : [])).map((url: string, index: number) => (
                            <div key={index} className="relative">
                              <img 
                                src={url} 
                                alt={`Current ${index + 1}`} 
                                className="w-16 h-16 object-cover rounded-lg border border-gray-300"
                              />
                              <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {index + 1}
                              </div>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">These images will be preserved. Upload new images below to add more.</p>
                      </div>
                    )}
                    
                    {uploadedImageIds.length > 0 && (
                      <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm text-green-700 flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {uploadedImageIds.length} new images ready for upload
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Item Video (Optional)
                    </label>
                    <input
                      ref={videoInputRef}
                      type="file"
                      accept="video/*"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                    {editingItem && editingItem.videoUrl && (
                      <div className="mt-2">
                        <p className="text-sm text-gray-600">Current video: {editingItem.videoUrl}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="featured" className="ml-2 text-sm font-medium text-gray-700">
                      Feature this item on homepage
                    </label>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      disabled={isUploading}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium py-3 px-4 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50 shadow-md hover:shadow-lg"
                    >
                      {isUploading ? (
                        <div className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          {editingItem ? "Updating..." : "Creating..."}
                        </div>
                      ) : (
                        editingItem ? "Update Item" : "Create Item"
                      )}
                    </button>
                    {editingItem && (
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="px-4 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-all shadow-md hover:shadow-lg"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Existing Items */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-6 shadow-xl border border-gray-200 backdrop-blur-sm">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 pb-4 border-b border-gray-200">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Manage Items</h2>
                
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:mt-0">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search items..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                    />
                    <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="px-4 py-2 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat === 'all' ? 'All Categories' : 
                         cat === 'cnc' ? 'CNC Designs' :
                         cat === 'cnc_machine' ? 'CNC Machine' :
                         cat === 'assembly' ? 'Assembly' :
                         cat === 'edging_machine' ? 'Edging Machine' :
                         cat === 'cutting_automatic_machine' ? 'Cutting Automatic Machine' :
                         cat === 'cutting_manual_machine' ? 'Cutting Manual Machine' :
                         cat === 'other' ? 'Other' :
                         cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {projects === undefined ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
              ) : filteredProjects.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14-4H9m10-4H7" />
                  </svg>
                  <h3 className="text-lg font-medium text-gray-900 mb-1">No items found</h3>
                  <p className="text-gray-500">
                    {searchTerm || filterCategory !== 'all' 
                      ? 'Try adjusting your search or filter' 
                      : 'Get started by creating a new item'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                  {filteredProjects.map((project) => (
                    <div
                      key={project._id}
                      className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-blue-300 group"
                    >
                      <div className="flex items-center space-x-4 flex-1">
                        <div className="flex space-x-1">
                          {project.imageUrls && project.imageUrls.length > 0 ? (
                            project.imageUrls.slice(0, 3).map((url, index) => (
                              <img
                                key={index}
                                src={url || ''}
                                alt={`${project.title} ${index + 1}`}
                                className="w-16 h-16 object-cover rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-300"
                              />
                            ))
                          ) : (
                            <div className="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center">
                              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          )}
                          {project.imageUrls && project.imageUrls.length > 3 && (
                            <div className="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center text-xs font-bold text-gray-600">
                              +{project.imageUrls.length - 3}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors duration-300">{project.title}</h3>
                            {project.featured && (
                              <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-yellow-900 text-xs font-bold rounded-full shadow-sm">
                                ⭐ Featured
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2 truncate">{project.description}</p>
                          <div className="flex items-center text-xs">
                            <span className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 px-2 py-1 rounded mr-2 font-medium truncate max-w-[120px]">
                              {project.category}
                            </span>
                            <span className="text-gray-500">{formatDate(project._creationTime)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(project)}
                          className="p-2 text-blue-600 hover:text-white hover:bg-blue-500 rounded-full transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-110"
                          title="Edit"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(project._id)}
                          className="p-2 text-red-600 hover:text-white hover:bg-red-500 rounded-full transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-110"
                          title="Delete"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}