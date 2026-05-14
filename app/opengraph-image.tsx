import { ImageResponse } from "next/og";

export const alt = "Skillforge — Every AI skill in one place";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(60% 60% at 20% 10%, rgba(124,58,237,0.55), transparent 60%), radial-gradient(50% 50% at 90% 30%, rgba(6,182,212,0.45), transparent 60%), radial-gradient(40% 40% at 70% 90%, rgba(236,72,153,0.40), transparent 60%), #0b0a14",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background:
                "linear-gradient(135deg, #8b5cf6, #ec4899 55%, #06b6d4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 800,
              color: "white",
            }}
          >
            ✦
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.5 }}>
            Skillforge
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              gap: 12,
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                background: "rgba(139, 92, 246, 0.25)",
                color: "#ddd6fe",
                border: "1px solid rgba(139, 92, 246, 0.5)",
              }}
            >
              Public
            </span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                background: "rgba(6, 182, 212, 0.22)",
                color: "#a5f3fc",
                border: "1px solid rgba(6, 182, 212, 0.5)",
              }}
            >
              Private
            </span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                background: "rgba(245, 158, 11, 0.22)",
                color: "#fde68a",
                border: "1px solid rgba(245, 158, 11, 0.5)",
              }}
            >
              Custom
            </span>
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            Every AI skill in one place.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: "rgba(245, 243, 255, 0.75)",
              maxWidth: 900,
            }}
          >
            Install public skills, share private ones with your team, and build
            custom skills — no code required.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "rgba(245, 243, 255, 0.55)",
          }}
        >
          <span>skillforge.app</span>
          <span>No-code · Drag & drop builder</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
