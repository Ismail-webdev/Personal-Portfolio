import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter"; // self-hosted font: no request to Google's servers
import "./index.css";
import App from "./App.jsx";
import "./i18n";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Suspense waits for a non-English translation file to load */}
    <Suspense fallback={null}>
      <App />
    </Suspense>
  </StrictMode>,
);
