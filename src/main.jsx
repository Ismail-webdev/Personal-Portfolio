import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/inter"; // self-hosted font: no request to Google's servers
import "./index.css";
import App from "./App.jsx";
import DeferredAnalytics from "./components/DeferredAnalytics";
import "./i18n";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {/* Suspense waits for a non-English translation file to load */}
      <Suspense fallback={null}>
        <App />
      </Suspense>
    </BrowserRouter>
    {/* Visitor stats; enable it in Vercel → your project → Analytics */}
    <DeferredAnalytics />
  </StrictMode>,
);
