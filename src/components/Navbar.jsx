// src/components/Navbar.jsx

import React from "react";
import { NavLink } from "react-router-dom";
// FIX: Confirmed the correct import path and extension for the component
import ThemeToggle from "./ThemeToggle.jsx";
import { Home as HomeIcon, BookOpen } from "lucide-react";

const Navbar = () => {
  // Use professional, theme-aware classes
  const navLinkClasses = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-lg font-medium transition-colors duration-200 flex items-center gap-1.5 
    ${
      isActive
        ? "bg-blue-600 text-white shadow-md dark:bg-blue-500"
        : "text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700"
    }`;

  return (
    <div className="sticky top-0 z-10 p-4 shadow-lg bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="flex max-w-4xl mx-auto items-center justify-center">
        {/* Navigation Links */}
        <div className="flex gap-10 sm:gap-20">
          <NavLink to="/" className={navLinkClasses}>
            <HomeIcon size={18} /> Home
          </NavLink>
          <NavLink to="/notes" className={navLinkClasses}>
            <BookOpen size={18} /> Notes
          </NavLink>
        </div>

        {/* Theme Toggle Button */}
        {/* <ThemeToggle /> */}
      </div>
    </div>
  );
};

export default Navbar;
