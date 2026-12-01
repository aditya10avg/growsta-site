import { ImageResponse } from "next/og";

export const alt = "Growsta: an AI growth team for small businesses";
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
          background: "#0d100f",
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 700 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#63d3a6",
              display: "flex",
            }}
          />
          Growsta
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700, maxWidth: 980 }}>
            Get found. Get the enquiry. Get the customer back.
          </div>
          <div style={{ fontSize: 32, color: "#a3aaa7", maxWidth: 900 }}>
            One AI growth team from first search to repeat customer. A real person approves every change.
          </div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 26, color: "#63d3a6" }}>
          <span>Search</span>
          <span>Ads</span>
          <span>Leads</span>
          <span>Front desk</span>
          <span>Follow-up</span>
          <span>Reviews</span>
        </div>
      </div>
    ),
    size,
  );
}
