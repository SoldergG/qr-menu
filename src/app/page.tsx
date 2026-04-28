"use client";

import { useEffect, useRef, useState } from "react";
import { RESTAURANT } from "@/lib/menu-data";
import Link from "next/link";

export default function LandingPage() {
  const [qrSrc, setQrSrc] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    async function generateQR() {
      const QRCode = (await import("qrcode")).default;
      const url = `${window.location.origin}/menu`;
      const dataUrl = await QRCode.toDataURL(url, {
        width: 200,
        margin: 2,
        color: { dark: "#1a1207", light: "#faf8f4" },
        errorCorrectionLevel: "H",
      });
      setQrSrc(dataUrl);
    }
    generateQR();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 fade-in" style={{ background: "var(--bg)" }}>
      <div className="text-6xl mb-4">{RESTAURANT.logo}</div>
      <h1 className="text-3xl font-bold text-center mb-1" style={{ color: "var(--text)" }}>
        {RESTAURANT.name}
      </h1>
      <p className="text-sm text-center mb-8" style={{ color: "var(--muted)" }}>
        {RESTAURANT.tagline}
      </p>

      {/* QR Code */}
      <div className="card p-6 mb-6 flex flex-col items-center gap-3">
        {qrSrc ? (
          <img src={qrSrc} alt="QR Code" className="w-40 h-40 rounded-lg" />
        ) : (
          <div className="w-40 h-40 rounded-lg animate-pulse" style={{ background: "var(--surface2)" }} />
        )}
        <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
          Scan to view our menu
        </p>
      </div>

      <Link
        href="/menu"
        className="px-8 py-3.5 rounded-xl font-semibold text-white text-sm transition-opacity hover:opacity-90"
        style={{ background: "var(--accent)" }}
      >
        View Menu →
      </Link>

      <div className="mt-8 text-center text-xs" style={{ color: "var(--muted)" }}>
        <p>{RESTAURANT.address}</p>
        <p className="mt-1">{RESTAURANT.hours}</p>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
