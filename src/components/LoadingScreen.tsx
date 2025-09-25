import { useEffect, useState } from 'react';

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[9999] bg-gradient-to-br from-primary-600 via-blue-700 to-indigo-800 flex items-center justify-center transition-opacity duration-500 ${
      progress >= 100 ? 'opacity-0' : 'opacity-100'
    }`}>
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float-up"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-elegant-float"></div>
      </div>

      {/* Loading Content */}
      <div className="relative z-10 text-center text-white">
        {/* Logo Animation */}
        <div className="mb-8 animate-scale-in">
          <div className="w-24 h-24 mx-auto mb-6 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/30 animate-premium-glow">
            <img
              src="/src/assest/bois_tech-removebg-preview.png"
              alt="Bois Tech Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent animate-text-shimmer">
            Bois Tech
          </h1>
          <p className="text-lg text-blue-100 animate-fade-in-up">Wood Processing Excellence</p>
        </div>

        {/* Loading Bar */}
        <div className="w-80 max-w-sm mx-auto mb-6">
          <div className="relative h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-white to-blue-200 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
          </div>
          <div className="flex justify-between text-sm text-blue-100 mt-2">
            <span>Loading...</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Loading Messages */}
        <div className="text-center animate-fade-in">
          {progress < 30 && (
            <p className="text-blue-200 animate-pulse">Preparing workspace...</p>
          )}
          {progress >= 30 && progress < 60 && (
            <p className="text-blue-200 animate-pulse">Loading components...</p>
          )}
          {progress >= 60 && progress < 90 && (
            <p className="text-blue-200 animate-pulse">Setting up environment...</p>
          )}
          {progress >= 90 && (
            <p className="text-blue-200 animate-pulse">Almost ready!</p>
          )}
        </div>

        {/* Floating Dots */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-2">
          <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>

      {/* Shimmer Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 animate-shimmer"></div>
    </div>
  );
}