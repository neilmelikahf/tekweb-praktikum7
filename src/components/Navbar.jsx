import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 font-sans">
      <div className="max-w-7xl mx-auto px-8 py-5">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img
              src="/logo.svg"
              alt="Ruang Ekspresi Logo"
              className="w-10 h-10 object-contain"
            />

            <div className="flex flex-col leading-tight">
              <span className="text-sm font-normal" style={{ color: "#0C63A8" }}>
                ruang
              </span>
              <span className="text-sm font-normal" style={{ color: "#0C63A8" }}>
                ekspresi
              </span>
            </div>
          </div>

          {/* Menu */}
          <div className="hidden md:flex space-x-10">

            <a
              href="#home"
              className="text-gray-700 hover:text-[#0C63A8] text-sm transition"
            >
              Home
            </a>

            <a
              href="#pillars"
              className="text-gray-700 hover:text-[#0C63A8] text-sm transition"
            >
              About
            </a>

            <a
              href="#schedule"
              className="text-gray-700 hover:text-[#0C63A8] text-sm transition"
            >
              Program
            </a>

            <a
              href="#projects"
              className="text-gray-700 hover:text-[#0C63A8] text-sm transition"
            >
              Project
            </a>

            <a
              href="#testimonials"
              className="text-gray-700 hover:text-[#0C63A8] text-sm transition"
            >
              Testimonials
            </a>

            <a
              href="#contact"
              className="text-gray-700 hover:text-[#0C63A8] text-sm transition"
            >
              Contact
            </a>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
