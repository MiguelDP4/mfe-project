// apps/host/src/index.tsx
import React, { Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ErrorBoundary } from "./ErrorBoundary";

/**
 * Carga remota vía Module Federation
 * (el nombre "home" debe coincidir con el remote)
 */
const RemoteHome = React.lazy(() => import("home/HomePage"));

function Layout() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif" }}>
      <nav style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
        <Link to="/" style={{ marginRight: 12 }}>Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <main style={{ padding: 24 }}>
        <ErrorBoundary>
          <Suspense fallback={<div>Cargando remote…</div>}>
            <Routes>
              <Route path="/" element={<RemoteHome />} />
              <Route path="/about" element={<p>About local del host</p>} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  </React.StrictMode>
);
