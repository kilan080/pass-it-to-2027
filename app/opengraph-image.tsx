import { ImageResponse } from "next/og";

export const alt = "Pass It to 2027: leave a line for a stranger, get one back";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#1f2a5c",
        color: "#fff",
        padding: 64,
      }}
    >
      <div style={{ fontSize: 36 }}>Pass It to 2027</div>
      <div
        style={{
          display: "flex",
          background: "#ffd66b",
          color: "#141833",
          borderRadius: 36,
          padding: 48,
          fontSize: 68,
          lineHeight: 1.2,
        }}
      >
        A stranger left something for you.
      </div>
      <div style={{ fontSize: 34 }}>Leave one line. Get one back.</div>
    </div>,
    size,
  );
}
