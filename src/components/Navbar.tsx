"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center h-16">
        
        {/* Logo */}
        <div className="text-xl font-bold tracking-tight">
          Range<span className="text-[var(--color-accent)]">Net</span>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-8 text-sm">
          <a href="#services" className="hover:text-cyan-400">Services</a>
          <a href="#pricing" className="hover:text-cyan-400">Pricing</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>

        {/* Hamburger */}
        <button 
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1"
        >
          <span className="w-6 h-[2px] bg-white"></span>
          <span className="w-6 h-[2px] bg-white"></span>
          <span className="w-6 h-[2px] bg-white"></span>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 bg-black/90">
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>
      )}
    </nav>
  );
}