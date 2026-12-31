import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
// Vercel のプレビューに出るコメント用ツールバーは vercel.live から読み込まれる
const isPreview = process.env.VERCEL_ENV === "preview";

const directives: Record<string, string[]> = {
  "default-src": ["'self'"],
  // 静的生成ではリクエストごとの nonce を付けられないため、Next.js のインラインスクリプトは 'unsafe-inline' で許可する
  "script-src": ["'self'", "'unsafe-inline'"],
  "style-src": ["'self'", "'unsafe-inline'"],
  // data: は Hyperspeed の SMAA 用テクスチャ
  "img-src": ["'self'", "data:", "blob:"],
  "font-src": ["'self'"],
  "connect-src": ["'self'"],
  "frame-src": ["'none'"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
};

if (isDev) {
  directives["script-src"].push("'unsafe-eval'");
  directives["connect-src"].push("ws:");
}

if (isPreview) {
  directives["script-src"].push("https://vercel.live");
  directives["style-src"].push("https://vercel.live");
  directives["img-src"].push("https://vercel.live", "https://vercel.com");
  directives["font-src"].push("https://vercel.live", "https://assets.vercel.com");
  directives["connect-src"].push("https://vercel.live", "wss://ws-us3.pusher.com");
  directives["frame-src"] = ["https://vercel.live"];
}

const contentSecurityPolicy = Object.entries(directives)
  .map(([name, values]) => `${name} ${values.join(" ")}`)
  .join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // next dev が AI エージェント向けの AGENTS.md を自動生成しないようにする
  agentRules: false,
  experimental: { agentUpgrade: false },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
