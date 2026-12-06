import { BRAND_A11Y_LABEL, BRAND_LOGO_BLUE } from "../lib/brand";

/**
 * The Λi app-icon tile: a white Λi mark on a rounded logo-blue square.
 * Geometry mirrors `assets/brand/mark-tile.svg`.
 * Decorative by default because a brand name is always rendered next to it; pass `labelled` where it stands alone.
 */
export function BrandMark({ size, className = "", labelled = false }: { size: number; className?: string; labelled?: boolean }) {
  const a11y = labelled ? { role: "img", "aria-label": BRAND_A11Y_LABEL } : { "aria-hidden": true as const };
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" className={`shrink-0 ${className}`} {...a11y}>
      <rect width="512" height="512" rx="112" fill={BRAND_LOGO_BLUE} />
      <svg x={106} y={131.6} width={300} height={248.8} viewBox="0 0 293 243" fill="#FFFFFF">
        <path d="M95,22 L137,22 L232,243 L190,243 L116,69 L42,243 L0,243 Z" />
        <rect x="255" y="71" width="38" height="172" />
        <circle cx="274" cy="23.5" r="23.5" />
      </svg>
    </svg>
  );
}
