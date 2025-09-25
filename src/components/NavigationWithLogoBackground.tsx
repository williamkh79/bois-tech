import { Authenticated } from "convex/react";
import { SignOutButton } from "../SignOutButton";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { LogoPure } from "./LogoPure";

interface NavigationWithLogoBackgroundProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export function NavigationWithLogoBackground({ activeSection, setActiveSection }: NavigationWithLogoBackgroundProps) {
  const isAdmin = useQuery(api.admin.isAdmin);

  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "portfolio", label: "Portfolio", icon: "🎨" },
    { id: "about", label: "About", icon: "ℹ️" },
    { id: "contact", label: "Contact", icon: "📞" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 backdrop-blur-lg border-b border-amber-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <LogoPure size="lg" />
            <div>
              <h1 className="text-2xl font-bold text-white">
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
                    ? "bg-white/20 text-white shadow-lg transform scale-105"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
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
                  ? "bg-red-500/20 text-white shadow-lg transform scale-105"
                  : "text-white/90 hover:bg-red-500/10 hover:text-white"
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
