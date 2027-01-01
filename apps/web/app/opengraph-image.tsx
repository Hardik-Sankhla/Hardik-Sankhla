import { ImageResponse } from "next/og";

export const alt =
  "Hardik Sankhla — AI Systems & ML Infrastructure Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0a0b0d",
          color: "#f3f4f6",
          border: "2px solid #1e242c",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "22px",
              color: "#10b981",
              fontFamily: "monospace",
              letterSpacing: "0.08em",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                backgroundColor: "#10b981",
              }}
            />
            <span>HARDIK_SANKHLA · AI SYSTEMS & ML INFRA</span>
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#939ca8",
              fontFamily: "monospace",
            }}
          >
            Jodhpur, India
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Hardik Sankhla
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#a1a8b3",
              lineHeight: 1.4,
              maxWidth: "960px",
            }}
          >
            Evaluation harnesses, isolated agent execution environments,
            from-scratch LLM research, and OpenTelemetry async backends.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            paddingTop: "24px",
            borderTop: "1px solid #232830",
            fontSize: "20px",
            fontFamily: "monospace",
            color: "#10b981",
          }}
        >
          <span>relay-connect</span>
          <span style={{ color: "#4b5563" }}>·</span>
          <span>sandboxlab</span>
          <span style={{ color: "#4b5563" }}>·</span>
          <span>hardik-llm-lab</span>
          <span style={{ color: "#4b5563" }}>·</span>
          <span>OTel LGTM Stack</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
