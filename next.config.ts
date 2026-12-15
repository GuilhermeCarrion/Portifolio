import type { NextConfig } from "next";

// Site estático: `next build` gera a pasta `out/`, que sobe em qualquer hospedagem.
const nextConfig: NextConfig = {
  output: "export",
  // as imagens já saem otimizadas (WebP) da pasta public/
  images: { unoptimized: true },
};

export default nextConfig;
