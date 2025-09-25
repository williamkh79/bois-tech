import { Authenticated, Unauthenticated, useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { HeroWithClickableCards } from "./components/HeroWithClickableCards";
import { PortfolioFixed } from "./components/PortfolioFixed";
import { AdminPanel } from "./components/AdminPanel";
import { NavigationWithModernLogo } from "./components/NavigationWithModernLogo";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { AdminLoginFormClean } from "./components/AdminLoginFormClean";
import { useState, useEffect } from "react";

export default function AppWithModernLogo() {
  const [activeSection, setActiveSection] = useState("home");
  const isAdmin = useQuery(api.admin.isAdmin);
  const ensureAdminAccess = useMutation(api.admin.ensureAdminAccess);
  const [adminAccessChecked, setAdminAccessChecked] = useState(false);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100" style={{background: 'linear-gradient(to bottom right, rgba(121, 188, 212, 0.1), rgba(255, 255, 255), rgba(121, 188, 212, 0.2))'}}>
      <NavigationWithModernLogo activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="relative">
        {activeSection === "home" && <HeroWithClickableCards />}
        {activeSection === "portfolio" && <PortfolioFixed />}
        {activeSection === "about" && <About />}
        {activeSection === "contact" && <Contact />}

        <Authenticated>
          {activeSection === "admin" && (
            <>
              {/* Show loading while checking admin access */}
              {isAdmin === undefined && (
                <div className="min-h-screen flex items-center justify-center p-8">
                  <div className="text-center bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-sky-200">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto mb-4"></div>
                    <h2 className="text-2xl font-bold text-sky-900 mb-2">Verifying Admin Access</h2>
                    <p className="text-sky-700">Please wait while we verify your credentials...</p>
                  </div>
                </div>
              )}

              {/* Show access denied if not admin */}
              {isAdmin === false && adminAccessChecked && (
                <div className="min-h-screen flex items-center justify-center p-8">
                  <div className="text-center bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-sky-200">
                    <div className="text-6xl mb-6">🚫</div>
                    <h2 className="text-3xl font-bold text-sky-900 mb-4">Access Denied</h2>
                    <p className="text-sky-700 mb-6">You don't have admin privileges to access this section.</p>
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
                  <div className="w-20 h-20 bg-gradient-to-br from-sky-600 to-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <span className="text-white text-3xl">🔐</span>
                  </div>
                  <h2 className="text-3xl font-bold text-sky-900 mb-4">Admin Login</h2>
                  <p className="text-sky-700">Sign in with admin credentials to manage items</p>
                </div>
                <AdminLoginFormClean />
              </div>
            </div>
          )}
        </Unauthenticated>
      </main>

      <Toaster />
    </div>
  );
}
