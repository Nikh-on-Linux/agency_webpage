import React from "react";

export type BrandCropVariant =
  | "intake"
  | "beams"
  | "grid-edge";

interface CropPreset {
  objectPosition: string;
  scale: string;
  darkSurface?: boolean;
}

const CROP_PRESETS: Record<BrandCropVariant, CropPreset> = {
  // Lower-left: curving cobalt-blue incoming filaments
  intake: {
    objectPosition: "20% 72%",
    scale: "scale-125",
  },
  // Upper-right: aligned parallel laser-thin blue output beams
  beams: {
    objectPosition: "80% 30%",
    scale: "scale-130",
  },
  // Center: 3D angled dark obsidian glass planes (dark-only pages)
  "grid-edge": {
    objectPosition: "50% 50%",
    scale: "scale-120",
    darkSurface: true,
  },
};

export default function BrandCrop({
  variant,
  className = "",
}: {
  variant: BrandCropVariant;
  className?: string;
}) {
  const preset = CROP_PRESETS[variant];
  const baseBg = preset.darkSurface ? "bg-black/60" : "bg-background/60";
  const radialFade = preset.darkSurface
    ? "bg-[radial-gradient(ellipse_at_center,transparent_0%,#000000_80%)]"
    : "bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_80%)]";
  const bottomFade = preset.darkSurface
    ? "bg-gradient-to-b from-transparent via-black/10 to-black"
    : "bg-gradient-to-b from-transparent via-background/10 to-background";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      {/* Cropped Brand Artwork */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand-abstract.jpg"
        alt=""
        style={{ objectPosition: preset.objectPosition }}
        className={`absolute inset-0 w-full h-full object-cover ${preset.scale} opacity-80`}
      />

      {/* Exact Hero Overlay Stack (non-distracting ambient integration) */}
      <div className={`absolute inset-0 ${baseBg} pointer-events-none z-0`} />
      <div className={`absolute inset-0 z-10 ${radialFade} opacity-100 pointer-events-none`} />
      <div className="absolute inset-0 z-10 bg-foreground/5 dark:bg-black/20 pointer-events-none mix-blend-overlay" />
      <div className={`absolute inset-0 z-10 ${bottomFade} pointer-events-none`} />
    </div>
  );
}
