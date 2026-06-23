"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "./language-provider";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const { messages } = useLanguage();

  useEffect(() => {
    const saved = localStorage.getItem("bizsim-theme");
    const enabled = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", enabled);
    setDark(enabled);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("bizsim-theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="focus-ring grid size-9 place-items-center rounded-lg border bg-surface text-muted transition hover:text-ink"
      aria-label={dark ? messages.theme.light : messages.theme.dark}
    >
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
