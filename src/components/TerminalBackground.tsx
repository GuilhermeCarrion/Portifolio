"use client";

import dynamic from "next/dynamic";
import type { FaultyTerminalProps } from "./FaultyTerminal/FaultyTerminal";

// O FaultyTerminal é WebGL: só existe no navegador e pesa ~30 KB.
// Carrega depois, sem SSR, e a página aparece antes dele.
const FaultyTerminal = dynamic(() => import("./FaultyTerminal/FaultyTerminal"), { ssr: false });

// Preset "Phosphor" do React Bits; quem usa pode sobrescrever (o contato usa mais fraco).
export default function TerminalBackground(props: FaultyTerminalProps) {
  return (
    <FaultyTerminal
      tint="#A7EF9E"
      glyphs="blocks"
      scale={1.5}
      digitSize={1.2}
      timeScale={0.5}
      brightness={0.75}
      glow={0.5}
      persistence={0.5}
      mouseStrength={0.5}
      mouseGlow={0.6}
      curvature={0.1}
      vignette={0.25}
      clickEffect="glitch"
      scanlineIntensity={0.5}
      // shader em tela cheia: em telas retina, dpr 2 desenha 4x mais pixels para um efeito
      // que já é borrado de propósito. Em 1 o visual é igual e a GPU trabalha bem menos.
      dpr={1}
      aria-hidden="true"
      {...props}
    />
  );
}
