// src/App.jsx
import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Certificates from "./pages/Certificates";

const Layout = () => (
  <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans selection:bg-[var(--accent-primary)] selection:text-white">
    <div className="noise"></div>
    <div className="bg-mesh">
      <div className="mesh-blob mesh-blob-1"></div>
      <div className="mesh-blob mesh-blob-2"></div>
    </div>
    <Navbar />
    <Outlet />
    <Footer />
  </div>
);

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
