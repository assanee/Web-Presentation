"use client";

import dynamic from "next/dynamic";

const ColorBends = dynamic(() => import("@/components/ColorBends"), {
  ssr: false,
});

export default function BackgroundEffects() {
  return (
    <>
      <div className="bg-grid" />
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ColorBends
          rotation={0}
          autoRotate={0}
          speed={0.2}
          scale={1}
          frequency={1}
          warpStrength={1}
          mouseInfluence={1}
          parallax={0.5}
          noise={0.1}
          transparent={true}
        />
      </div>
    </>
  );
}
