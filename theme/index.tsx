import React, { createContext, useContext, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import { darkColors, lightColors, palette, radii, spacing, type SemanticColors } from "./colors";

export type Theme = {
  colors: SemanticColors;
  palette: typeof palette;
  spacing: typeof spacing;
  radii: typeof radii;
  mode: "light" | "dark";
  setMode: (mode: "light" | "dark") => void;
  toggleMode: () => void;
};

const ThemeContext = createContext<Theme | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const initialMode: "light" | "dark" = systemScheme === "dark" ? "dark" : "light";
  const [mode, setMode] = useState<"light" | "dark">(initialMode);

  const value = useMemo<Theme>(() => {
    const colors = mode === "dark" ? darkColors : lightColors;
    return {
      colors,
      palette,
      spacing,
      radii,
      mode,
      setMode,
      toggleMode: () => setMode((m) => (m === "dark" ? "light" : "dark")),
    };
  }, [mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export function useColors(): SemanticColors {
  return useTheme().colors;
}
