// src/App.jsx
import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Certificates from "./pages/Certificates";
import { MotionConfig } from "framer-motion";
import { homeSEO, certificatesSEO, updatePageSEO } from "./seo";

const SceneCanvas = lazy(() => import("./three/SceneCanvas"));
import {
  clearPointerActive,
  setPointerNDC,
  setRoutePath,
  setInspectMode,
  setScrollProgress,
  useInspectMode,
} from "./three/sceneStore";

const Layout = () => {
  const [rootEl, setRootEl] = useState(null);
  const [loadScene, setLoadScene] = useState(false);
  const [inspectMode] = useInspectMode();
  const location = useLocation();
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    let idleId;
    const timer = window.setTimeout(() => {
      if (window.requestIdleCallback) {
        idleId = window.requestIdleCallback(() => setLoadScene(true), { timeout: 2000 });
      } else {
        setLoadScene(true);
      }
    }, 1000);
    return () => {
      window.clearTimeout(timer);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
    };
  }, []);

  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      setInspectMode(false);
      window.scrollTo({ top: 0, behavior: "instant" });
      previousPath.current = location.pathname;
    }
    setRoutePath(location.pathname);
    updatePageSEO(location.pathname.startsWith("/certificates") ? certificatesSEO : homeSEO);
  }, [location.pathname]);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
    };

    const handlePointerMove = (event) => {
      const x = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const y = -(event.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
      setPointerNDC(x, y);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", clearPointerActive);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", clearPointerActive);
    };
  }, []);

  return (
    <div
      ref={setRootEl}
      className="relative min-h-screen overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans selection:bg-[var(--accent-primary)] selection:text-white"
    >
      {loadScene && <Suspense fallback={null}><SceneCanvas eventSource={rootEl} /></Suspense>}
      <div className="noise"></div>
      <div inert={inspectMode}>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Navbar />
      </div>
      <main id="main-content" tabIndex={-1} inert={inspectMode} className="relative z-10">
        <Outlet />
      </main>
      <div inert={inspectMode} className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

const HomeSections = () => (
  <>
    <Header />
    <About />
    <Skills />
    <Projects />
    <Contact />
  </>
);

function App() {
  return (
    <MotionConfig reducedMotion="user">
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomeSections />} />
        <Route path="/certificates" element={<Certificates />} />
      </Route>
    </Routes>
    </MotionConfig>
  );
}

export default App;
