import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    // Next 16.5 起，next dev 預設會在 AGENTS.md 加入「要 AI 工具照升級提醒行事」的區塊，這裡關閉。
    // 代價是 next dev／next build 不再提醒安全升級，要自己留意 Next.js 的安全公告。
    agentUpgrade: false,
  },
};

export default nextConfig;
