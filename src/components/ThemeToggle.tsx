"use client";

import { useTheme, type ThemeMode } from "./ThemeProvider";

const themes: {
  value: ThemeMode;
  label: string;
}[] = [
  {
    value: "light",
    label: "Aydınlık",
  },
  {
    value: "dark",
    label: "Karanlık",
  },
  {
    value: "system",
    label: "Sistem",
  },
];

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {mode === "light" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.42 1.42" />
          <path d="m17.65 17.65 1.42 1.42" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.35 17.65-1.42 1.42" />
          <path d="m19.07 4.93-1.42 1.42" />
        </>
      )}

      {mode === "dark" && (
        <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
      )}

      {mode === "system" && (
        <>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </>
      )}
    </svg>
  );
}

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-toggle" role="group" aria-label="Tema seçimi">
      {themes.map((item) => (
        <button
          key={item.value}
          type="button"
          className={`theme-toggle-button ${
            theme === item.value ? "active" : ""
          }`}
          onClick={() => setTheme(item.value)}
          title={item.label}
          aria-label={item.label}
          aria-pressed={theme === item.value}
        >
          <ThemeIcon mode={item.value} />
        </button>
      ))}
    </div>
  );
}
