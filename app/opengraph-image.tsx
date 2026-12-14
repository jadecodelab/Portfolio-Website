import { ImageResponse } from "next/og";
import { OgCard, ogContentType, ogSize, publicImageDataUrl } from "@/lib/og";

export const alt = "Ngoc (Jade) Hui — Computer Science student building full-stack apps";
export const size = ogSize;
export const contentType = ogContentType;

export default async function OpenGraphImage() {
  const image = await publicImageDataUrl("/projects/pet-grooming-crm/dashboard.png");

  return new ImageResponse(
    (
      <OgCard
        eyebrow="Portfolio · CS @ Cal State East Bay"
        title="Full-stack apps, shaped by a design background."
        description="Case studies, devlog, and UX/UI work by Ngoc (Jade) Hui."
        image={image}
      />
    ),
    size,
  );
}
