// The logo mark as an inline SVG element, for next/og image routes (apple icon, share image).
// Same geometry as app/icon.svg and LogoMark in components/ui.tsx.
export function BrandMark({ size, rounded = true }: { size: number; rounded?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx={rounded ? 9 : 0} fill="#0b6b4f" />
      <rect x="7" y="18" width="4.5" height="5" rx="1.6" fill="#ffffff" />
      <rect x="13.75" y="14.5" width="4.5" height="8.5" rx="1.6" fill="#ffffff" />
      <rect x="20.5" y="12" width="4.5" height="11" rx="1.6" fill="#ffffff" />
      <path d="M22.75 3.9Q23.4 6.85 26.35 7.5Q23.4 8.15 22.75 11.1Q22.1 8.15 19.15 7.5Q22.1 6.85 22.75 3.9Z" fill="#63d3a6" />
    </svg>
  );
}
