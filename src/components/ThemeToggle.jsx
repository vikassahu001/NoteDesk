// src/components/ThemeToggle.jsx

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext"; // <-- Import the custom hook

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  // Reusable button style for the navbar
  const buttonStyle = `p-2 rounded-lg transition-colors duration-200 
    text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 
    hover:bg-gray-100 dark:hover:bg-gray-700`;

  return (
    <button
      onClick={toggleTheme}
      className={buttonStyle}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? <Moon size={22} /> : <Sun size={22} />}
    </button>
  );
};

export default ThemeToggle;
