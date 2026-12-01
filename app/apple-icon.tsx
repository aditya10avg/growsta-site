import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS home-screen icon: the same mark, full bleed (iOS rounds the corners itself).
export default function AppleIcon() {
  return new ImageResponse(<BrandMark size={180} rounded={false} />, size);
}
