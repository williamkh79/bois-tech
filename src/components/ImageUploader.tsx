import React, { useState, useCallback, useRef } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { toast } from 'sonner';

interface ImageFile {
  file: File;
  preview: string;
  id: string;
  uploadProgress: number;
  uploadStatus: 'pending' | 'uploading' | 'completed' | 'error';
  storageId?: string;
}

interface ImageUploaderProps {
  onImagesUploaded: (storageIds: string[]) => void;
  maxImages?: number;
  maxFileSize?: number; // in MB
  allowedTypes?: string[];
  className?: string;
}

export function ImageUploader({
  onImagesUploaded,
  maxImages = 10,
  maxFileSize = 5,
  allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  className = ''
}: ImageUploaderProps) {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Check admin access
  const isAdmin = useQuery(api.admin.isAdmin);
  const generateUploadUrl = useMutation(api.projects.generateUploadUrl);
  
  // Don't render if not admin
  if (isAdmin === false) {
    return (
      <div className="p-8 text-center bg-red-50 border border-red-200 rounded-xl">
        <div className="text-red-600 text-xl mb-2">🚫</div>
        <h3 className="text-lg font-semibold text-red-800 mb-2">Access Denied</h3>
        <p className="text-red-600">Only administrators can upload images.</p>
      </div>
    );
  }
  
  // Show loading while checking admin status
  if (isAdmin === undefined) {
    return (
      <div className="p-8 text-center bg-blue-50 border border-blue-200 rounded-xl">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-blue-600">Verifying admin access...</p>
      </div>
    );
  }

  // Generate unique ID for each image
  const generateId = () => Math.random().toString(36).substr(2, 9);

  // Validate file
  const validateFile = (file: File): string | null => {
    if (!allowedTypes.includes(file.type)) {
      return `File type ${file.type} is not supported. Please use: ${allowedTypes.join(', ')}`;
    }
    
    if (file.size > maxFileSize * 1024 * 1024) {
      return `File size must be less than ${maxFileSize}MB`;
    }
    
    return null;
  };

  // Process files
  const processFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const validFiles: ImageFile[] = [];
    
    for (const file of fileArray) {
      const error = validateFile(file);
      if (error) {
        toast.error(`${file.name}: ${error}`);
        continue;
      }
      
      if (images.length + validFiles.length >= maxImages) {
        toast.error(`Maximum ${maxImages} images allowed`);
        break;
      }
      
      const imageFile: ImageFile = {
        file,
        preview: URL.createObjectURL(file),
        id: generateId(),
        uploadProgress: 0,
        uploadStatus: 'pending'
      };
      
      validFiles.push(imageFile);
    }
    
    setImages(prev => [...prev, ...validFiles]);
  }, [images.length, maxImages, maxFileSize, allowedTypes]);

  // Handle drag events
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFiles(files);
    }
  }, [processFiles]);

  // Handle file input change
  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFiles(files);
    }
  };

  // Remove image
  const removeImage = (id: string) => {
    setImages(prev => {
      const updated = prev.filter(img => img.id !== id);
      // Revoke object URL to prevent memory leaks
      const imageToRemove = prev.find(img => img.id === id);
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.preview);
      }
      return updated;
    });
  };

  // Upload single image
  const uploadImage = async (imageFile: ImageFile): Promise<string | null> => {
    try {
      // Update status to uploading
      setImages(prev => prev.map(img => 
        img.id === imageFile.id 
          ? { ...img, uploadStatus: 'uploading' as const, uploadProgress: 0 }
          : img
      ));

      // Get upload URL
      const uploadUrl = await generateUploadUrl();
      
      // Create XMLHttpRequest for progress tracking
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) {
            const progress = Math.round((e.loaded / e.total) * 100);
            setImages(prev => prev.map(img => 
              img.id === imageFile.id 
                ? { ...img, uploadProgress: progress }
                : img
            ));
          }
        });

        xhr.addEventListener('load', async () => {
          if (xhr.status === 200) {
            try {
              const response = JSON.parse(xhr.responseText);
              const storageId = response.storageId;
              
              // Update status to completed
              setImages(prev => prev.map(img => 
                img.id === imageFile.id 
                  ? { ...img, uploadStatus: 'completed' as const, uploadProgress: 100, storageId }
                  : img
              ));
              
              resolve(storageId);
            } catch (error) {
              reject(new Error('Failed to parse upload response'));
            }
          } else {
            reject(new Error(`Upload failed with status ${xhr.status}`));
          }
        });

        xhr.addEventListener('error', () => {
          reject(new Error('Upload failed'));
        });

        xhr.open('POST', uploadUrl);
        xhr.setRequestHeader('Content-Type', imageFile.file.type);
        xhr.send(imageFile.file);
      });

    } catch (error) {
      // Update status to error
      setImages(prev => prev.map(img => 
        img.id === imageFile.id 
          ? { ...img, uploadStatus: 'error' as const }
          : img
      ));
      
      throw error;
    }
  };

  // Upload all images
  const uploadAllImages = async () => {
    const pendingImages = images.filter(img => img.uploadStatus === 'pending');
    
    if (pendingImages.length === 0) {
      toast.error('No images to upload');
      return;
    }

    setIsUploading(true);
    const uploadedStorageIds: string[] = [];

    try {
      // Upload images sequentially to avoid overwhelming the server
      for (const imageFile of pendingImages) {
        try {
          const storageId = await uploadImage(imageFile);
          if (storageId) {
            uploadedStorageIds.push(storageId);
          }
        } catch (error) {
          console.error(`Failed to upload ${imageFile.file.name}:`, error);
          toast.error(`Failed to upload ${imageFile.file.name}`);
        }
      }

      if (uploadedStorageIds.length > 0) {
        onImagesUploaded(uploadedStorageIds);
        toast.success(`Successfully uploaded ${uploadedStorageIds.length} images`);
      }

    } catch (error) {
      console.error('Upload failed:', error);
      toast.error('Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  // Clear all images
  const clearAll = () => {
    images.forEach(img => URL.revokeObjectURL(img.preview));
    setImages([]);
  };

  // Get upload statistics
  const stats = {
    total: images.length,
    pending: images.filter(img => img.uploadStatus === 'pending').length,
    uploading: images.filter(img => img.uploadStatus === 'uploading').length,
    completed: images.filter(img => img.uploadStatus === 'completed').length,
    errors: images.filter(img => img.uploadStatus === 'error').length
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer ${
          isDragOver
            ? 'border-blue-500 bg-blue-50 scale-[1.02]'
            : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
        }`}
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={allowedTypes.join(',')}
          onChange={handleFileInput}
          className="hidden"
        />
        
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              {isDragOver ? 'Drop images here' : 'Upload Company Images'}
            </h3>
            <p className="text-gray-500">
              Drag & drop images here, or <span className="text-blue-500 font-medium">click to browse</span>
            </p>
            <p className="text-sm text-gray-400 mt-2">
              Max {maxImages} images • Max {maxFileSize}MB each • {allowedTypes.map(type => type.split('/')[1].toUpperCase()).join(', ')}
            </p>
          </div>
        </div>
      </div>

      {/* Upload Stats */}
      {images.length > 0 && (
        <div className="mt-6 flex items-center justify-between bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-gray-600">
              {stats.total} images selected
            </span>
            {stats.completed > 0 && (
              <span className="text-green-600 font-medium">
                {stats.completed} uploaded
              </span>
            )}
            {stats.errors > 0 && (
              <span className="text-red-600 font-medium">
                {stats.errors} failed
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={clearAll}
              className="px-4 py-2 text-sm text-gray-600 hover:text-red-600 transition-colors"
            >
              Clear All
            </button>
            <button
              onClick={uploadAllImages}
              disabled={isUploading || stats.pending === 0}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
            >
              {isUploading ? 'Uploading...' : `Upload ${stats.pending} Images`}
            </button>
          </div>
        </div>
      )}

      {/* Image Previews */}
      {images.length > 0 && (
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {images.map((imageFile) => (
            <div key={imageFile.id} className="relative group">
              <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={imageFile.preview}
                  alt={imageFile.file.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Upload Progress Overlay */}
                {imageFile.uploadStatus === 'uploading' && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                      <div className="text-sm font-medium">{imageFile.uploadProgress}%</div>
                    </div>
                  </div>
                )}
                
                {/* Status Icons */}
                {imageFile.uploadStatus === 'completed' && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                
                {imageFile.uploadStatus === 'error' && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                )}
              </div>
              
              {/* Remove Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(imageFile.id);
                }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100 flex items-center justify-center"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              {/* File Info */}
              <div className="mt-2 px-1">
                <p className="text-xs text-gray-600 truncate" title={imageFile.file.name}>
                  {imageFile.file.name}
                </p>
                <p className="text-xs text-gray-400">
                  {(imageFile.file.size / (1024 * 1024)).toFixed(1)} MB
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}