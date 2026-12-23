import { useState } from "react";

type Theme = "light" | "dark";

// index.html sets data-theme before React loads (no white flash); this keeps it in sync.
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(
    () => (document.documentElement.dataset.theme as Theme) ?? "light",
  );

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // private mode: the choice just isn't remembered
    }
    setTheme(next);
  };

  return { theme, toggle };
}
