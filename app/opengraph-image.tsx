import { ImageResponse } from "next/og";

import { airport, siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0b1526 0%, #16305c 55%, #1e4a86 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#e0a83a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
            }}
          >
            ✈
          </div>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>
            <span>Bhogapuram</span>
            <span style={{ color: "#e0a83a" }}>.com</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 940,
            }}
          >
            Alluri Sitarama Raju International Airport, Bhogapuram
          </div>
          <div style={{ fontSize: 30, color: "#c3d2e8", maxWidth: 900 }}>
            Airport news · Real estate · Hotels &amp; stays · Tourist places
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {[
            `IATA ${airport.iata}`,
            "3,800 m runway",
            "6 mn passengers a year",
            "Vizianagaram, Andhra Pradesh",
          ].map((chip) => (
            <div
              key={chip}
              style={{
                display: "flex",
                border: "1px solid rgba(255,255,255,0.28)",
                borderRadius: 999,
                padding: "10px 22px",
                fontSize: 24,
                color: "#e8eef8",
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
