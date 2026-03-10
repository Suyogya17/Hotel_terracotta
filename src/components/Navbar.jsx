import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-white/70 shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-2xl font-bold text-gray-800">
          Hotel Terracotta
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 font-medium">
          <a href="#about" className="hover:text-orange-500">About</a>
          <a href="#rooms" className="hover:text-orange-500">Rooms</a>
          <a href="#services" className="hover:text-orange-500">Services</a>
          <a href="#gallery" className="hover:text-orange-500">Gallery</a>
          <a href="#contact" className="hover:text-orange-500">Contact</a>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg flex flex-col items-center space-y-4 py-6">
          <a href="#about">About</a>
          <a href="#rooms">Rooms</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>
      )}
    </nav>
  );
}