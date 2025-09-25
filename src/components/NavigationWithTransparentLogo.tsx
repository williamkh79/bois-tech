import { Authenticated } from "convex/react";
import { SignOutButton } from "../SignOutButton";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { LogoPure } from "./LogoPure";
import { DarkModeToggle } from "./DarkModeToggle";
import { useState } from "react";

interface NavigationWithTransparentLogoProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export function NavigationWithTransparentLogo({ activeSection, setActiveSection }: NavigationWithTransparentLogoProps) {
  const isAdmin = useQuery(api.admin.isAdmin);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "portfolio", label: "Portfolio", icon: "🎨" },
    { id: "about", label: "About", icon: "ℹ️" },
    { id: "contact", label: "Contact", icon: "📞" },
  ];

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    setIsMobileMenuOpen(false); // Close mobile menu when section is selected
  };

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-sky-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <LogoPure size="xl" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent">
                Bois Tech
              </h1>
              
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSectionChange(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-lg transform scale-105"
                    : "text-sky-700 hover:bg-sky-100 hover:text-sky-800"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}

            <button
              onClick={() => handleSectionChange("admin")}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                activeSection === "admin"
                  ? "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg transform scale-105"
                  : "text-red-600 hover:bg-red-100 hover:text-red-700"
              }`}
            >
              <span>⚙️</span>
              <span>Admin</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-3 rounded-lg text-sky-700 hover:bg-sky-100 transition-colors duration-200 min-h-[48px] min-w-[48px] flex items-center justify-center"
              aria-label="Toggle mobile menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Desktop auth and dark mode */}
          <div className="hidden md:flex items-center space-x-4">
            <DarkModeToggle />
            <Authenticated>
              <SignOutButton />
            </Authenticated>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-sky-200 bg-white/95 backdrop-blur-lg">
            <div className="px-4 py-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSectionChange(item.id)}
                  className={`w-full text-left px-4 py-4 rounded-lg font-medium transition-all duration-300 flex items-center space-x-3 text-base min-h-[48px] shadow-sm ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-lg"
                      : "text-sky-700 hover:bg-sky-100 hover:text-sky-800 bg-white/80"
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-semibold">{item.label}</span>
                </button>
              ))}
              
              <button
                onClick={() => handleSectionChange("admin")}
                className={`w-full text-left px-4 py-4 rounded-lg font-medium transition-all duration-300 flex items-center space-x-3 text-base min-h-[48px] shadow-sm ${
                  activeSection === "admin"
                    ? "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg"
                    : "text-red-600 hover:bg-red-100 hover:text-red-700 bg-white/80"
                }`}
              >
                <span className="text-xl">⚙️</span>
                <span className="font-semibold">Admin</span>
              </button>
              
              <Authenticated>
                <div className="pt-4 border-t border-sky-200 mt-4">
                  <SignOutButton />
                </div>
              </Authenticated>
              
              {/* Mobile Dark Mode Toggle */}
              <div className="pt-4 border-t border-sky-200 mt-4">
                <div className="flex items-center justify-between px-4 py-2">
                  <span className="text-sky-700 font-medium">Dark Mode</span>
                  <DarkModeToggle />
                </div>
              </div>
              

            </div>
          </div>
        )}
      </div>
    </nav>
    </>
  );
}
