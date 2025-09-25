import { useTheme } from '../contexts/ThemeContext';

export function DarkModeToggle() {
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <button
      onClick={toggleDarkMode}
      className={`relative inline-flex h-8 w-14 items-center justify-center rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 group ${
        isDarkMode 
          ? 'bg-gradient-to-r from-indigo-600 to-purple-700 shadow-lg shadow-purple-500/25' 
          : 'bg-gradient-to-r from-amber-400 to-orange-500 shadow-lg shadow-orange-500/25'
      }`}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Background gradient overlay */}
      <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-indigo-500 to-purple-600' 
          : 'bg-gradient-to-r from-amber-300 to-orange-400'
      }`} />
      
      {/* Toggle circle */}
      <div className={`relative z-10 flex h-6 w-6 transform items-center justify-center rounded-full bg-white shadow-lg ring-0 transition-all duration-300 ease-in-out ${
        isDarkMode ? 'translate-x-3' : '-translate-x-3'
      } group-hover:scale-110`}>
        
        {/* Icon container */}
        <div className="flex items-center justify-center transition-all duration-300">
          {isDarkMode ? (
            // Moon icon
            <svg 
              className="h-4 w-4 text-indigo-600 transition-all duration-300" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
            </svg>
          ) : (
            // Sun icon
            <svg 
              className="h-4 w-4 text-orange-500 transition-all duration-300" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M12,2A1,1,0,0,0,11,3V4a1,1,0,0,0,2,0V3A1,1,0,0,0,12,2Z" />
              <path d="M21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Z" />
              <path d="M4,11H3a1,1,0,0,0,0,2H4a1,1,0,0,0,0-2Z" />
              <path d="M18.36,6.64a1,1,0,0,0-1.41,0l-.71.71a1,1,0,1,0,1.41,1.41l.71-.71A1,1,0,0,0,18.36,6.64Z" />
              <path d="M6.64,18.36a1,1,0,0,0,1.41,0l.71-.71a1,1,0,0,0-1.41-1.41l-.71.71A1,1,0,0,0,6.64,18.36Z" />
              <path d="M12,22a1,1,0,0,0,1-1V20a1,1,0,0,0-2,0v1A1,1,0,0,0,12,22Z" />
              <path d="M17.66,17.66a1,1,0,0,0,1.41-1.41l-.71-.71a1,1,0,0,0-1.41,1.41Z" />
              <path d="M6.34,6.34a1,1,0,0,0,1.41,1.41l.71-.71a1,1,0,0,0-1.41-1.41Z" />
              <circle cx="12" cy="12" r="4" />
            </svg>
          )}
        </div>
      </div>
      
      {/* Glow effect on hover */}
      <div className={`absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-30 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-indigo-400 to-purple-500 blur-sm' 
          : 'bg-gradient-to-r from-amber-300 to-orange-400 blur-sm'
      }`} />
      
      {/* Ripple effect */}
      <div className={`absolute inset-0 rounded-full animate-ping opacity-20 ${
        isDarkMode ? 'bg-purple-400' : 'bg-orange-400'
      }`} style={{ animationDuration: '2s' }} />
    </button>
  );
}