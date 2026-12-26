import { ImageResponse } from "next/og";

export const alt = "Conversion, inline text that converts when you click it";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          color: "#171717",
          fontSize: 72,
        }}
      >
        The trail is
        <div
          style={{
            display: "flex",
            margin: "0 22px",
            padding: "8px 28px",
            borderRadius: 18,
            background: "#e8e8e8",
          }}
        >
          8 kilometers
        </div>
        long.
      </div>
    ),
    size,
  );
}
