/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/notes/tamper-evident-agent-sandboxes",
        destination: "/notes/tamper-evident-agent-sandbox-telemetry",
        permanent: true,
      },
      {
        source: "/notes/async-ai-backends-and-otel",
        destination: "/notes/otel-lgtm-observability-for-async-workers",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
