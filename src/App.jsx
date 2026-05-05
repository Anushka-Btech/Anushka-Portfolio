import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";
import Skills from "./Skills";

export default function App() {
  const [dark, setDark] = useState(true);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className={dark ? "bg-black text-white" : "bg-white text-black"}>
      
      {/* Cursor Glow */}
      <div
        className="pointer-events-none fixed w-40 h-40 rounded-full bg-blue-500/20 blur-3xl"
        style={{ left: pos.x - 80, top: pos.y - 80 }}
      />

      {/* Toggle Button */}
      <button
        onClick={() => setDark(!dark)}
        className="fixed bottom-6 right-6 px-4 py-2 bg-blue-500 rounded z-50"
      >
        Toggle
      </button>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}