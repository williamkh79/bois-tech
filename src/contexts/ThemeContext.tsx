import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check localStorage first
    const saved = localStorage.getItem('boistech-darkMode');
    if (saved !== null) {
      return JSON.parse(saved);
    }
    // Default to light mode instead of system preference
    return false;
  });

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('boistech-darkMode', JSON.stringify(isDarkMode));
    
    // Apply dark mode to document
    const html = document.documentElement;
    const body = document.body;
    
    if (isDarkMode) {
      html.classList.add('dark');
      body.classList.add('dark');
      
      // Update CSS custom properties for dark mode
      html.style.setProperty('--color-light', '#0f172a');
      html.style.setProperty('--color-dark', '#f8fafc');
      html.style.setProperty('--color-primary', '#60a5fa');
      html.style.setProperty('--color-primary-light', '#93c5fd');
      html.style.setProperty('--color-primary-dark', '#3b82f6');
      
      // Set meta theme-color for mobile browsers
      let metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (!metaThemeColor) {
        metaThemeColor = document.createElement('meta');
        metaThemeColor.setAttribute('name', 'theme-color');
        document.head.appendChild(metaThemeColor);
      }
      metaThemeColor.setAttribute('content', '#0f172a');
    } else {
      html.classList.remove('dark');
      body.classList.remove('dark');
      
      // Update CSS custom properties for light mode
      html.style.setProperty('--color-light', '#ffffff');
      html.style.setProperty('--color-dark', '#2563eb');
      html.style.setProperty('--color-primary', '#3b82f6');
      html.style.setProperty('--color-primary-light', '#60a5fa');
      html.style.setProperty('--color-primary-dark', '#1d4ed8');
      
      // Set meta theme-color for mobile browsers
      let metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (!metaThemeColor) {
        metaThemeColor = document.createElement('meta');
        metaThemeColor.setAttribute('name', 'theme-color');
        document.head.appendChild(metaThemeColor);
      }
      metaThemeColor.setAttribute('content', '#ffffff');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev: boolean) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}