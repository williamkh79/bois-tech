import { api } from "../convex/_generated/api";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { HeroWithFixedCards } from "./components/HeroWithFixedCards";
import { SimplePortfolio } from "./components/SimplePortfolio";
import { AdminPanel } from "./components/AdminPanel";
import { NavigationWithTransparentLogo } from "./components/NavigationWithTransparentLogo";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { AdminLoginForm } from "./components/AdminLoginForm";
import { Footer } from "./components/Footer";
import { LoadingScreen } from "./components/LoadingScreen";
import { FloatingActionButton } from "./components/FloatingActionButton";

import { useTheme } from "./contexts/ThemeContext";
import { useState, useEffect } from "react";
import { useQuery, useMutation, Authenticated, Unauthenticated } from "convex/react";

export default function AppWithFixedCards() {
  const [activeSection, setActiveSection] = useState("home");
  const [isLoading, setIsLoading] = useState(true);
  const { isDarkMode } = useTheme();
  const isAdmin = useQuery(api.admin.isAdmin);
  const ensureAdminAccess = useMutation(api.admin.ensureAdminAccess);
  const incrementVisitorCount = useMutation(api.visitors.incrementVisitorCount);
  const [adminAccessChecked, setAdminAccessChecked] = useState(false);

  // Loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // 3 seconds loading
    
    return () => clearTimeout(timer);
  }, []);

  // Track visitor count on app load (only once per session)
  useEffect(() => {
    let tracked = false;
    const trackVisitor = async () => {
      if (!tracked) {
        try {
          await incrementVisitorCount();
          tracked = true;
        } catch (error) {
          console.error("Failed to track visitor:", error);
        }
      }
    };
    
    trackVisitor();
  }, [incrementVisitorCount]);

  // Ensure admin access is checked when user is authenticated
  useEffect(() => {
    const checkAdminAccess = async () => {
      if (isAdmin === false && !adminAccessChecked) {
        try {
          await ensureAdminAccess();
          setAdminAccessChecked(true);
        } catch (error) {
          console.error("Failed to ensure admin access:", error);
          setAdminAccessChecked(true); // Mark as checked even if failed
        }
      }
    };

    checkAdminAccess();
  }, [isAdmin, ensureAdminAccess, adminAccessChecked]);

  // Handle footer navigation
  useEffect(() => {
    const handleNavigate = (event: CustomEvent) => {
      setActiveSection(event.detail);
    };

    document.addEventListener('navigate', handleNavigate as EventListener);
    return () => {
      document.removeEventListener('navigate', handleNavigate as EventListener);
    };
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen />}
      
      <div className={`min-h-screen transition-all duration-500 ${
        isLoading ? 'overflow-hidden' : ''
      } ${isDarkMode ? 'dark' : ''} bg-gradient-to-br from-blue-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900`}>
      <NavigationWithTransparentLogo activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="relative">
        {activeSection === "home" && <HeroWithFixedCards />}
        {activeSection === "portfolio" && <SimplePortfolio />}
        {activeSection === "about" && <About />}
        {activeSection === "contact" && <Contact />}


        <Authenticated>
          {activeSection === "admin" && (
            <>
              {/* Show loading while checking admin access */}
              {isAdmin === undefined && (
                <div className="min-h-screen flex items-center justify-center p-8">
                  <div className="text-center bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-blue-200">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <h2 className="text-2xl font-bold text-blue-900 mb-2">Verifying Admin Access</h2>
                    <p className="text-blue-700">Please wait while we verify your credentials...</p>
                  </div>
                </div>
              )}

              {/* Show access denied if not admin */}
              {isAdmin === false && (
                <div className="min-h-screen flex items-center justify-center p-8">
                  <div className="text-center bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-blue-200">
                    <div className="text-6xl mb-6">🚫</div>
                    <h2 className="text-3xl font-bold text-blue-900 mb-4">Access Denied</h2>
                    <p className="text-blue-700 mb-6">You don't have admin privileges to access this section.</p>
                    <SignOutButton />
                  </div>
                </div>
              )}

              {/* Show admin panel if admin */}
              {isAdmin === true && <AdminPanel />}
            </>
          )}
        </Authenticated>

        <Unauthenticated>
          {activeSection === "admin" && (
            <div className="min-h-screen flex items-center justify-center p-8">
              <div className="w-full max-w-md">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <span className="text-white text-3xl">🔐</span>
                  </div>
                  <h2 className="text-3xl font-bold text-blue-900 mb-4">Admin Login</h2>
                  <p className="text-blue-700">Sign in with admin credentials to manage items</p>
                </div>
                <AdminLoginForm />
              </div>
            </div>
          )}
        </Unauthenticated>
      </main>

      {/* Footer - Only shown on main sections, not admin */}
      {activeSection !== "admin" && <Footer />}

      {/* Floating Action Button */}
      {!isLoading && activeSection !== "admin" && <FloatingActionButton />}

      <Toaster />
      </div>
    </>
  );
}