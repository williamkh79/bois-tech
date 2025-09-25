import { useAuthActions } from "@convex-dev/auth/react";
import { useState } from "react";
import { toast } from "sonner";

export function AdminLoginForm() {
  const { signIn } = useAuthActions();
  const [submitting, setSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Hardcoded admin credentials
  const ADMIN_EMAIL = "admin@boistech.com";
  const ADMIN_PASSWORD = "boistech123";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Check hardcoded credentials first
    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      toast.error("Invalid admin credentials. Please check your email and password.");
      setSubmitting(false);
      return;
    }

    try {
      // Create form data for Convex Auth
      const formData = new FormData();
      formData.set("email", email);
      formData.set("password", password);
      formData.set("flow", "signIn");
      
      await signIn("password", formData);
      toast.success("Welcome, Admin!");
    } catch (error: any) {
      console.error("Sign in error:", error);
      toast.error("Authentication failed. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-2" style={{color: 'rgba(121, 188, 212, 0.8)'}}>
            Admin Email
          </label>
          <input
            className="w-full px-4 py-3 rounded-lg bg-white border border-blue-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none transition-shadow shadow-sm hover:shadow"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@boistech.com"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-2" style={{color: 'rgba(121, 188, 212, 0.8)'}}>
            Password
          </label>
          <input
            className="w-full px-4 py-3 rounded-lg bg-white border border-blue-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none transition-shadow shadow-sm hover:shadow"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            required
          />
        </div>
        
        <button 
          className="w-full px-4 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
          type="submit" 
          disabled={submitting}
        >
          {submitting ? "Signing in..." : "Sign In as Admin"}
        </button>
      </form>
    </div>
  );
}