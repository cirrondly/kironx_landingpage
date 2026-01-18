import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0b0b0b 0%, #0f172a 100%)",
          borderRadius: 14,
          color: "#e7e5e4",
          fontSize: 40,
          fontWeight: 900,
          letterSpacing: -1,
        }}
      >
        K
      </div>
    ),
    {
      ...size,
    }
  );
}
