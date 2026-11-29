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
          background: "linear-gradient(135deg, #1B080C 0%, #3A121B 52%, #1B080C 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
          border: "8px solid #D8A94B",
          color: "#FAF3E6",
          fontFamily: "serif",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#F3D58D",
            marginBottom: 20,
          }}
        >
          Sacred Vedic Astrology • Ayodhya Dham
        </div>
        <div style={{ fontSize: 76, fontWeight: "bold", color: "#FAF3E6", marginBottom: 14 }}>
          JyotishGuru
        </div>
        <div style={{ fontSize: 38, color: "#D8A94B", marginBottom: 26 }}>
          Acharya Shri Ravindra Shukla Shastri
        </div>
        <div style={{ fontSize: 23, color: "#FAF3E6", opacity: 0.88, maxWidth: 880 }}>
          Live Drik Panchang • 24 Ekadashi &amp; Parana • 16 Shodashvarga Kundali • WhatsApp: +91 80091 24454
        </div>
      </div>
    ),
    { ...size }
  );
}
// END OF FILE
