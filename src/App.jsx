// src/App.jsx
import React, { useEffect, useState } from "react";
import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Certificates from "./pages/Certificates";
import SceneCanvas from "./three/SceneCanvas";
import {
  clearPointerActive,
  setPointerNDC,
  setRoutePath,
  setScrollProgress,
} from "./three/sceneStore";

const Layout = () => {
  const [rootEl, setRootEl] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setRoutePath(location.pathname);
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
      <SceneCanvas eventSource={rootEl} />
      <div className="noise"></div>
      <Navbar />
      <main className="relative z-10">
        <Outlet />
      </main>
      <div className="relative z-10">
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
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomeSections />} />
        <Route path="/certificates" element={<Certificates />} />
      </Route>
    </Routes>
  );
}

export default App;
