import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header({ brand = "Neorox Gaming", nav = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-indigo-900 via-purple-800 to-pink-900 text-white sticky top-0 z-50 shadow-xl w-full">
      <div className="w-full px-4 sm:px-6 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-pink-500 to-yellow-400 flex items-center justify-center font-bold text-black text-lg sm:text-xl shadow-lg">
            N
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm sm:text-xl font-extrabold tracking-tight italic">{brand}</h1>
            <p className="text-[9px] sm:text-xs text-gray-200">Download. Play. Share.</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 flex-1 justify-center">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm hover:text-yellow-400 transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right-side buttons & Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto md:ml-0">
         

          {/* Hamburger */}
          <button
            className="md:hidden focus:outline-none flex-shrink-0"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-5 sm:w-6 h-5 sm:h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden origin-top w-full bg-indigo-800 shadow-xl"
          >
            <ul className="flex flex-col gap-3 px-4 py-4 sm:px-6">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="block text-white text-sm sm:text-base hover:text-yellow-400 transition-colors duration-200"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
