import { ImageResponse } from "next/og";

export const runtime = "edge";
export const revalidate = 3600;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://")
    ? process.env.NEXT_PUBLIC_SITE_URL
    : "https://kironx.com";
  const logoUrl = new URL("/favicon.svg", origin).toString();
  const suggestionUrl = new URL("/suggestion.png", origin).toString();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(135deg, #D6D3D1 0%, #57534D 100%)",
          color: "#44403B",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "rgba(87,83,77,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
              border: "1px solid rgba(231,229,228,0.16)",
            }}
          >
            <img
              src={logoUrl}
              alt="KironX Logo"
              style={{ width: 40, height: 40 }}
            />
          </div>
          <div style={{ fontSize: 42, fontWeight: 800, letterSpacing: -1 }}>
            KironX
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 56,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: -1.5,
            maxWidth: 980,
          }}
        >
          Organic Growth Intelligence for X
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 28,
            lineHeight: 1.35,
            opacity: 0.9,
            maxWidth: 800,
          }}
        >
          Understand what you talk about, who engages with you, and where to
          comment ( without bots, spam, or automation).
        </div>

       

        <div
          style={{
            marginTop: 44,
            display: "flex",
            gap: 12,
            alignItems: "center",
            fontSize: 22,
            opacity: 0.9,
          }}
        >
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 999,
              border: "1px solid rgba(87,83,77,0.18)",
              background: "rgba(87,83,77,0.06)",
            }}
          >
            kironx.com
          </div>
          <div style={{ opacity: 0.8 }}>/ Organic growth, real engagement</div>
        </div>

         <div
          style={{
            position: "absolute",
            right: -100,
            transform:"rotate(5deg)",
            bottom: 0,
            padding: 4,
            border: "1px solid rgba(15,15,15,0.82)",
            background: "#f9f9f9",
            borderRadius: 22,
            width: "100%",
            height: "auto",
            maxWidth: 320,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={suggestionUrl}
            alt="KironX suggestions"
            style={{
              width: "300px",
              borderRadius: 8,
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
