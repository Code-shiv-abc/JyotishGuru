import { ImageResponse } from "next/og";
import { SITE_URL, BRAND_NAME, ACHARYA_NAME, CONTACT_PHONE_DISPLAY } from "@/lib/constants";

export const runtime = "edge";
export const alt = `${BRAND_NAME} - ${ACHARYA_NAME} | Ayodhya Dham`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#1A080C",
          backgroundImage: "radial-gradient(circle at 50% 0%, #4A111A 0%, #1A080C 85%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "44px",
          fontFamily: "serif",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            background: "#FBF6EC",
            border: "4px solid #C9A84C",
            borderRadius: "28px",
            padding: "40px 56px",
          }}
        >
          <img
            src={`${SITE_URL}/logo-full.png`}
            alt={BRAND_NAME}
            width={220}
            height={220}
            style={{ objectFit: "contain", marginBottom: 16 }}
          />
          <div
            style={{
              fontSize: 42,
              fontWeight: "bold",
              color: "#7A1F2B",
              marginBottom: 10,
            }}
          >
            {ACHARYA_NAME}
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#4A362C",
              marginBottom: 22,
            }}
          >
            Ayodhya Dham • Serving Pan-India &amp; NRI Worldwide
          </div>
          <div
            style={{
              fontSize: 20,
              background: "#7A1F2B",
              color: "#F7ECD6",
              fontWeight: "bold",
              padding: "10px 26px",
              borderRadius: "999px",
            }}
          >
            Drik Panchang • Janam Kundali • Online E-Puja • Pan-India Pandit • {CONTACT_PHONE_DISPLAY}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
// END OF FILE
