import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

import ThemeProvider from "../components/ThemeProvider";

import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Antikor Hava — Ankara",
  description:
    "Ankara'nın anlık ve saatlik hava durumu, ilçe bazlı meteoroloji verileri ve tahminleri.",
  applicationName: "Antikor Hava",
};

const themeScript = `
  (function () {
    try {
      var saved = localStorage.getItem("antikor-hava-theme");

      var theme =
        saved === "light" ||
        saved === "dark" ||
        saved === "system"
          ? saved
          : "dark";

      var resolved =
        theme === "system"
          ? (
              window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light"
            )
          : theme;

      document.documentElement.setAttribute(
        "data-theme",
        resolved
      );
    } catch (error) {
      document.documentElement.setAttribute(
        "data-theme",
        "dark"
      );
    }
  })();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={jakartaSans.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
          }}
        />
      </head>

      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
