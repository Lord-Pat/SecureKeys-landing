import { ImageResponse } from "next/og"

export const alt = "SecureKeys: tus credenciales, tus dispositivos, tu control"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#0E1116",
          color: "#F4F6F8",
        }}
      >
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -2 }}>SecureKeys</div>
        <div style={{ marginTop: 24, fontSize: 40, color: "#2BD4A4" }}>
          Tus credenciales. Tus dispositivos. Tu control.
        </div>
      </div>
    ),
    size,
  )
}
