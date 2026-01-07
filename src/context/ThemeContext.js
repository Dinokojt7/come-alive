"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { THEME } from "@/config/constants";
import clientData from "@/data/clientData.json";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;

    // Set CSS variables
    Object.entries(THEME.colors).forEach(([key, value]) => {
      if (typeof value === "string") {
        root.style.setProperty(`--color-${key}`, value);
      } else if (typeof value === "object") {
        Object.entries(value).forEach(([nestedKey, nestedValue]) => {
          root.style.setProperty(`--color-${key}-${nestedKey}`, nestedValue);
        });
      }
    });

    // Set font variables
    root.style.setProperty("--font-heading", THEME.fonts.heading);
    root.style.setProperty("--font-body", THEME.fonts.body);
  }, []);

  const themeConfig = {
    theme: THEME,
    client: clientData,
  };

  return (
    <ThemeContext.Provider value={themeConfig}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
