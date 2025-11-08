// src/context/ThemeContext.jsx

import React, { createContext, useState, useEffect, useContext } from "react";

// 1. Create the Context
const ThemeContext = createContext();
// 2. Create the Provider Component
export const ThemeProvider = ({ children }) => {
  // Get theme from localStorage or default to 'system' preference
  const getInitialTheme = () => {
    if (typeof window !== "undefined" && window.localStorage) {
      const storedPrefs = window.localStorage.getItem("theme");
      if (typeof storedPrefs === "string") {
        return storedPrefs;
      }
      // Check system preference
      const userMedia = window.matchMedia("(prefers-color-scheme: dark)");
      if (userMedia.matches) {
        return "dark";
      }
    }
    return "light"; // default
  };

  const [theme, setTheme] = useState(getInitialTheme);

  // 3. Effect to apply the theme
  useEffect(() => {
    const root = window.document.documentElement;

    // Remove old theme class
    root.classList.remove(theme === "dark" ? "light" : "dark");
    // Add new theme class
    root.classList.add(theme);

    // Save preference to localStorage
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 4. Create a custom hook for easy access
export const useTheme = () => {
  return useContext(ThemeContext);
};
