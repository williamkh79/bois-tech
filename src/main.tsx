import { createRoot } from "react-dom/client";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import { ThemeProvider } from "./contexts/ThemeContext";
import "./index.css";
import AppWithFixedCards from "./AppWithFixedCards";

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string);

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <ConvexAuthProvider client={convex}>
      <AppWithFixedCards />
    </ConvexAuthProvider>
  </ThemeProvider>,
);