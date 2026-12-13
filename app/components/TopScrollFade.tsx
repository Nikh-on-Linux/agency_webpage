import React from "react";

/**
 * Fixed top-of-viewport dissolve curtain seated just below Header (z-40 vs Header z-50).
 * Solid across the navbar band (0..62%) so scrolled content becomes completely invisible
 * behind the transparent navbar, then feathers smoothly into the page.
 */
export default function TopScrollFade({
  surface = "background",
}: {
  surface?: "background" | "black";
}) {
  if (surface === "black") {
    return (
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-28 md:h-32 z-40 pointer-events-none bg-gradient-to-b from-black from-55% via-black/85 via-80% to-transparent"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-28 md:h-32 z-40 pointer-events-none bg-gradient-to-b from-background from-55% via-background/85 via-80% to-transparent"
    />
  );
}
