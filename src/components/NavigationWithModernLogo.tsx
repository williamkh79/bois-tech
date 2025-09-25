import { Authenticated } from "convex/react";
import { SignOutButton } from "../SignOutButton";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { LogoModern } from "./LogoModern";

interface NavigationWithModernLogoProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export function NavigationWithModernLogo({ activeSection, setActiveSection }: NavigationWithModernLogoProps) {
  const isAdmin = useQuery(api.admin.isAdmin);

  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "portfolio", label: "Portfolio", icon: "🎨" },
    { id: "about", label: "About", icon: "ℹ️" },
    { id: "contact", label: "Contact", icon: "📞" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-blue-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <LogoModern size="lg" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">
                Bois Tech
              </h1>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg transform scale-105"
                    : "text-blue-700 hover:bg-blue-100 hover:text-blue-800"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}

            <button
              onClick={() => setActiveSection("admin")}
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

          <div className="flex items-center space-x-4">
            <Authenticated>
              <SignOutButton />
            </Authenticated>
          </div>
        </div>
      </div>
    </nav>
  );
}
