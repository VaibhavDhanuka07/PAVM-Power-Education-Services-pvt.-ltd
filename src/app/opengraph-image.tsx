import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "PAVM Power Education Services — Discover Universities and Courses";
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
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #0b1e4b 0%, #123a8f 55%, #0e7490 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 4, color: "#7dd3fc", fontWeight: 700 }}>
          PAVM POWER EDUCATION SERVICES
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 800, lineHeight: 1.1, marginTop: 28 }}>
          Discover Universities and Courses
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#dbeafe", marginTop: 28, lineHeight: 1.35 }}>
          Online, distance, vocational and regular programs with transparent fees and admission counselling.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#fbbf24", fontWeight: 700, marginTop: 44 }}>
          www.onlineuniversityedu.com
        </div>
      </div>
    ),
    { ...size },
  );
}
