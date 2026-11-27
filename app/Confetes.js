"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a biblioteca só no navegador, fora do bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

// Efeito rápido de confetes ao entrar na página.
export default function Confetes() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    // Respeita quem pediu ao sistema para reduzir animações: sem tamanho,
    // o componente não renderiza nada.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    function atualizarTamanho() {
      setTamanho({ largura: window.innerWidth, altura: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, []);

  // Depois que os confetes caem, desmonta o canvas e remove o listener de resize.
  if (terminou || !tamanho) return null;

  return (
    <Confetti
      width={tamanho.largura}
      height={tamanho.altura}
      numberOfPieces={300}
      recycle={false}
      gravity={0.4}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", top: 0, left: 0, pointerEvents: "none" }}
    />
  );
}
