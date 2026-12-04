import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "JyotishGuru — Acharya Shri Ravindra Shukla Shastri | Vedic Astrologer in Ayodhya Dham";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#FBF6EC",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
          border: "12px solid #7A1F2B",
          color: "#2E1F1A",
          fontFamily: "serif",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: "0.22em", textTransform: "uppercase", color: "#855D14", marginBottom: 18 }}>
          Sacred Vedic Astrology • Ayodhya Dham
        </div>
        <div style={{ fontSize: 78, fontWeight: "bold", color: "#2E1F1A", marginBottom: 12 }}>
          JyotishGuru
        </div>
        <div style={{ fontSize: 38, color: "#7A1F2B", fontWeight: "bold", marginBottom: 24 }}>
          Acharya Shri Ravindra Shukla Shastri
        </div>
        <div
          style={{
            fontSize: 22,
            background: "#E8871E",
            color: "#2E1F1A",
            fontWeight: "bold",
            padding: "12px 28px",
            borderRadius: "999px",
          }}
        >
          Drik Panchang • 24 Ekadashi • 16 Shodashvarga Kundali • +91 80091 24454
        </div>
      </div>
    ),
    { ...size }
  );
}
// END OF FILE
