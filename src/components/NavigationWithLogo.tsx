import { Authenticated } from "convex/react";
import { SignOutButton } from "../SignOutButton";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export function NavigationWithLogo({ activeSection, setActiveSection }: NavigationProps) {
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
      {/* SUPER VISIBLE Mobile Menu Button */}
      <div className="fixed top-2 right-2 z-[99999]">
        <button
          onClick={() => {
            alert('Button clicked! Menu state: ' + !isMobileMenuOpen);
            setIsMobileMenuOpen(!isMobileMenuOpen);
          }}
          className="w-16 h-16 bg-red-600 text-white rounded-full shadow-2xl border-4 border-yellow-400 flex items-center justify-center text-3xl font-black"
          style={{
            position: 'fixed',
            top: '10px',
            right: '10px',
            zIndex: 99999,
            display: 'flex'
          }}
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-primary-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/src/assest/bois_tech-removebg-preview.png"
                alt="Bois Tech Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary-800 to-primary-600 bg-clip-text text-transparent">
                Bois Tech
              </h1>
              
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSectionChange(item.id)}
                className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-1 sm:space-x-2 text-sm sm:text-base ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg transform scale-105"
                    : "text-primary-700 hover:bg-primary-100 hover:text-primary-800"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}

            <button
              onClick={() => handleSectionChange("admin")}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-1 sm:space-x-2 text-sm sm:text-base ${
                activeSection === "admin"
                  ? "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg transform scale-105"
                  : "text-red-600 hover:bg-red-100 hover:text-red-700"
              }`}
            >
              <span>⚙️</span>
              <span>Admin</span>
            </button>
          </div>

          {/* Mobile menu button and auth */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Authenticated>
              <div className="hidden md:block">
                <SignOutButton />
              </div>
            </Authenticated>
          </div>
        </div>

        {/* Mobile Navigation Menu - FIXED POSITION */}
        <div className={`block sm:block md:hidden lg:hidden xl:hidden transition-all duration-300 ease-in-out fixed top-20 left-0 right-0 z-[90] ${
          isMobileMenuOpen ? 'block' : 'hidden'
        }`}>
          <div className="mx-4 px-4 py-6 space-y-3 bg-white backdrop-blur-lg border border-primary-200 shadow-2xl rounded-2xl">
            {/* Debug indicator */}
            <div className="text-sm text-center text-primary-600 mb-4 font-semibold border-b border-primary-200 pb-2">
              📱 Mobile Menu (State: {isMobileMenuOpen ? 'Open' : 'Closed'})
            </div>
            
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSectionChange(item.id)}
                className={`w-full text-left px-4 py-4 rounded-lg font-medium transition-all duration-300 flex items-center space-x-3 text-base min-h-[48px] shadow-sm ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg"
                    : "text-primary-700 hover:bg-primary-100 hover:text-primary-800 bg-white/80"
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
              <div className="pt-4 border-t border-primary-200 mt-4">
                <SignOutButton />
              </div>
            </Authenticated>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
}
