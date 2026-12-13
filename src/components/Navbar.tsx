import Link from "next/link";
import BrandLogo from "./BrandLogo";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link
          href="/"
          className="navbar-brand"
          aria-label="Antikor Hava ana sayfa"
        >
          <BrandLogo />
        </Link>

        <div className="navbar-actions">
          <div className="navbar-source">
            <span className="navbar-source-dot" />

            <div className="navbar-source-text">
              <span>Veri Kaynağı</span>
              <strong>MGM</strong>
            </div>
          </div>

          <div className="navbar-divider" />

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
