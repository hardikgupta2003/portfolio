import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={`relative flex h-9 w-16 items-center rounded-full border border-md-outline-variant bg-md-surface-container-high px-1 transition-colors ${className}`}
    >
      <span
        className={`absolute top-1 flex h-7 w-7 items-center justify-center rounded-full bg-md-primary text-md-on-primary shadow-md transition-transform duration-300 ${
          isDark ? "translate-x-0" : "translate-x-7"
        }`}
      >
        {isDark ? <Moon size={14} /> : <Sun size={14} />}
      </span>
      <Sun size={13} className="absolute right-2 text-md-on-surface-variant" />
      <Moon size={13} className="absolute left-2 text-md-on-surface-variant" />
    </button>
  );
}
