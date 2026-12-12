import { Suspense, lazy, useEffect, useState } from "react";

// Vercel Web Analytics is cookieless, so no consent banner is needed.
// It loads only after the page has finished loading and the browser is idle,
// so it never competes with the content visitors came for (keeps LCP fast).
const Analytics = lazy(() =>
  import("@vercel/analytics/react").then((m) => ({ default: m.Analytics })),
);

const DeferredAnalytics = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const whenIdle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1));
    const start = () => whenIdle(() => setReady(true));

    if (document.readyState === "complete") {
      start();
      return undefined;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return ready ? (
    <Suspense fallback={null}>
      <Analytics />
    </Suspense>
  ) : null;
};

export default DeferredAnalytics;
