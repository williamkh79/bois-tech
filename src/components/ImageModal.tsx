import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageModalProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: (finalIndex: number) => void; // Modified to pass back the final index
  title: string;
}

export function ImageModal({
  images,
  currentIndex,
  isOpen,
  onClose,
  title,
}: ImageModalProps) {
  const [internalCurrentIndex, setInternalCurrentIndex] = useState(currentIndex);

  // Update internal state when currentIndex prop changes (only when modal opens)
  useEffect(() => {
    if (isOpen) {
      setInternalCurrentIndex(currentIndex);
    }
  }, [currentIndex, isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          onClose(internalCurrentIndex);
          break;
        case "ArrowLeft":
          setInternalCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
          break;
        case "ArrowRight":
          setInternalCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
          break;
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [isOpen, onClose, images.length, internalCurrentIndex]);

  if (!isOpen) return null;

  const handleNext = () => {
    setInternalCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handlePrevious = () => {
    setInternalCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleClose = () => {
    onClose(internalCurrentIndex);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      onClick={handleClose}
    >
      <div className="relative max-w-full max-h-full w-full h-full flex items-center justify-center">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 z-20 p-2 bg-white/20 text-white rounded-full hover:bg-white/30 transition-colors"
        >
          <X size={32} />
        </button>

        {/* Navigation buttons */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevious();
              }}
              className="absolute left-6 z-10 p-3 bg-white/20 text-white rounded-full hover:bg-white/30 transition-colors"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-6 z-10 p-3 bg-white/20 text-white rounded-full hover:bg-white/30 transition-colors"
            >
              <ChevronRight size={32} />
            </button>
          </>
        )}

        {/* Image counter */}
        {images.length > 1 && (
          <div className="absolute top-6 left-6 z-20 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            {internalCurrentIndex + 1} / {images.length}
          </div>
        )}

        {/* Image title */}
        <div className="absolute bottom-6 left-6 z-20 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
          {title}
        </div>

        {/* Main image container */}
        <div 
          className="relative max-w-full max-h-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={images[internalCurrentIndex]}
            alt={`${title} - Image ${internalCurrentIndex + 1}`}
            className="max-w-full max-h-[80vh] object-contain"
          />
        </div>

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 max-w-[90vw] overflow-x-auto">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setInternalCurrentIndex(index);
                }}
                className={`flex-shrink-0 w-16 h-16 rounded overflow-hidden border-2 ${
                  index === internalCurrentIndex
                    ? 'border-white'
                    : 'border-transparent hover:border-white/50'
                }`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}