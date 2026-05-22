"use client";

/**
 * AmbientBackground
 *
 * Section-level atmospheric layer that integrates with the global
 * EnvironmentSystem. Provides per-section volumetric effects.
 */
export function AmbientBackground({
  variant = "default",
  glowColor,
  secondaryColor,
}: {
  variant?: "default" | "hero" | "dense" | "contact" | "services";
  glowColor?: string;
  secondaryColor?: string;
}) {
  const primaryGlow = glowColor || (
    variant === "hero" ? "rgba(43, 170, 122, 0.06)"
    : variant === "contact" ? "rgba(214, 179, 106, 0.05)"
    : variant === "services" ? "rgba(43, 170, 122, 0.05)"
    : "rgba(43, 170, 122, 0.04)"
  );

  const secondGlow = secondaryColor || (
    variant === "hero" ? "rgba(214, 179, 106, 0.04)"
    : variant === "contact" ? "rgba(43, 170, 122, 0.03)"
    : "rgba(214, 179, 106, 0.03)"
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* ═══════════════════════════════════════════
          SECTION VOLUMETRIC BLOOM
          ═══════════════════════════════════════════ */}
      <div
        className="absolute -top-[15%] -right-[8%] w-[600px] h-[600px] rounded-full blur-[100px]"
        style={{ background: primaryGlow, transition: "background 2s ease" }}
      />
      <div
        className="absolute -bottom-[12%] -left-[8%] w-[500px] h-[500px] rounded-full blur-[120px]"
        style={{ background: secondGlow, transition: "background 2s ease" }}
      />

      {variant !== "default" && (
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full blur-[100px]"
          style={{ background: primaryGlow, transition: "background 2s ease" }}
        />
      )}

      {/* ═══════════════════════════════════════════
          LIGHT STREAKS — Section-local (Pure CSS)
          ═══════════════════════════════════════════ */}
      <div
        className="absolute top-[22%] left-0 w-[55%] h-[1px] animate-streak-left"
        style={{
          background: `linear-gradient(90deg, transparent, ${primaryGlow.replace(/[\d.]+\)$/, "0.14)")}, ${secondGlow.replace(/[\d.]+\)$/, "0.08)")}, transparent)`,
        }}
      />
      <div
        className="absolute top-[62%] right-0 w-[40%] h-[1px] animate-streak-right"
        style={{
          background: `linear-gradient(90deg, transparent, ${secondGlow.replace(/[\d.]+\)$/, "0.1)")}, ${primaryGlow.replace(/[\d.]+\)$/, "0.04)")}, transparent)`,
        }}
      />

      {/* ═══════════════════════════════════════════
          FLOATING PARTICLES — Section-aware (Pure CSS)
          ═══════════════════════════════════════════ */}
      <div
        className="absolute w-1 h-1 rounded-full blur-[0.5px] animate-particle-1"
        style={{ background: primaryGlow.replace(/[\d.]+\)$/, "0.35)") }}
      />
      <div
        className="absolute w-[3px] h-[3px] rounded-full blur-[1px] animate-particle-2"
        style={{ background: secondGlow.replace(/[\d.]+\)$/, "0.2)") }}
      />

      {variant === "dense" && (
        <>
          <div className="absolute top-[55%] right-[8%] w-[400px] h-[400px] bg-[#5B3C88]/[0.04] rounded-full blur-[100px]" />
          <div className="absolute top-[18%] left-[12%] w-[350px] h-[350px] rounded-full blur-[80px]"
               style={{ background: primaryGlow }} />
          <div
            className="absolute w-[2px] h-[2px] rounded-full blur-[0.5px] animate-particle-3"
            style={{ background: primaryGlow.replace(/[\d.]+\)$/, "0.3)") }}
          />
        </>
      )}

      {/* ═══════════════════════════════════════════
          CINEMATIC FOG — Top & Bottom
          ═══════════════════════════════════════════ */}
      <div
        className="absolute top-0 left-0 right-0 h-[15%]"
        style={{ background: "linear-gradient(to bottom, rgba(7, 8, 9, 0.25), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-[25%]"
        style={{ background: "linear-gradient(to top, rgba(7, 8, 9, 0.35), transparent)" }}
      />
    </div>
  );
}
