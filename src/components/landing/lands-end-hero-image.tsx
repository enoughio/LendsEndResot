"use client";

import { useState } from "react";
import { landsEndImage } from "@/lib/lands-end-image";

const HERO_KAYAK = landsEndImage("kayak");
const HERO_FALLBACK = "https://landsend.storyretreat.in/mobileHero.jpeg";

export function LandsEndHeroImage() {
  const [src, setSrc] = useState(HERO_KAYAK);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="Kayaking on the lake at Land's End"
      className="absolute inset-0 size-full object-cover"
      onError={() => {
        if (src !== HERO_FALLBACK) setSrc(HERO_FALLBACK);
      }}
    />
  );
}
