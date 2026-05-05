import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full flex justify-between items-center px-6 md:px-10 py-4 bg-black/30 backdrop-blur-md border-b border-white/10 z-50">
      
      <h1 className="text-xl font-bold text-blue-400">Anushka</h1>

      {/* Desktop */}
      <div className="hidden md:flex space-x-6 text-gray-300">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      {/* Mobile Button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-white"
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 right-6 bg-black/80 p-6 rounded-xl space-y-4">
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </div>
      )}

    </nav>
  );
}