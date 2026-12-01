// The logo mark as an inline SVG element, for next/og image routes (apple icon, share image).
// Same geometry as app/icon.svg and LogoMark in components/ui.tsx.
export function BrandMark({ size, rounded = true }: { size: number; rounded?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <rect width="40" height="40" rx={rounded ? 11 : 0} fill="#0b6b4f" />
      <path d="M25.8 16.42A9.4 9.4 0 1 0 27.6 21.95H19.4" fill="none" stroke="#ffffff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29.3 6.45Q30.02 9.83 33.4 10.55Q30.02 11.27 29.3 14.65Q28.58 11.27 25.2 10.55Q28.58 9.83 29.3 6.45Z" fill="#63d3a6" />
    </svg>
  );
}