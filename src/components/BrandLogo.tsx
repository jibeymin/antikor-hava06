"use client";

import Image from "next/image";
import { useState } from "react";

export default function BrandLogo() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="brand-logo">
      <div className="brand-logo-image">
        {imageError ? (
          <span className="brand-logo-fallback" aria-hidden="true">
            A
          </span>
        ) : (
          <Image
            src="/branding/antikor-logo.png"
            alt="Antikor"
            width={44}
            height={44}
            priority
            onError={() => setImageError(true)}
          />
        )}
      </div>

      <div className="brand-logo-text">
        <span className="brand-name">
          ANTIKOR <span>HAVA</span>
        </span>

        <span className="brand-description">Ankara &amp; Adıyaman</span>
      </div>
    </div>
  );
}
