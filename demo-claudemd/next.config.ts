import type { NextConfig } from "next";

if (!process.env.NEXT_PUBLIC_APP_NAME?.trim()) {
  throw new Error(
    "Variável obrigatória NEXT_PUBLIC_APP_NAME não definida. Copie .env.example para .env.local.",
  );
}

const nextConfig: NextConfig = {
  // Impede o `next dev` de gerar AGENTS.md / CLAUDE.md
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
