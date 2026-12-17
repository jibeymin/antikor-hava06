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
  title: {
    default: "Antikor Hava | Ankara & Adıyaman Hava Durumu",
    template: "%s | Antikor Hava",
  },

  description:
    "Ankara ve Adıyaman için ilçe bazlı anlık hava durumu, saatlik meteoroloji tahminleri, sıcaklık, nem, rüzgar, basınç ve yağış verileri.",

  applicationName: "Antikor Hava",

  keywords: [
    "Antikor Hava",
    "Ankara hava durumu",
    "Adıyaman hava durumu",
    "Ankara ilçeleri hava durumu",
    "Adıyaman ilçeleri hava durumu",
    "MGM",
    "Meteoroloji",
    "Saatlik hava durumu",
    "Anlık hava durumu",
  ],

  openGraph: {
    title: "Antikor Hava | Ankara & Adıyaman",
    description:
      "Ankara ve Adıyaman için anlık meteoroloji verileri ve saatlik hava durumu tahminleri.",
    siteName: "Antikor Hava",
    locale: "tr_TR",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Antikor Hava | Ankara & Adıyaman",
    description:
      "İlçe bazlı anlık hava durumu ve saatlik meteoroloji tahminleri.",
  },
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
