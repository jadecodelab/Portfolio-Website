import fs from "node:fs/promises";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export const ogColors = {
  cream: "#F7F5F0",
  mat: "#E6EDE9",
  jade: "#1B4D3E",
  ink: "#0F1B17",
  charcoal: "#3A3A38",
};

/** Read an image from /public as a data URL so next/og can embed it. */
export async function publicImageDataUrl(publicPath: string) {
  const filePath = path.join(process.cwd(), "public", publicPath);
  const data = await fs.readFile(filePath);
  const ext = path.extname(publicPath).slice(1).toLowerCase();
  const mime = ext === "jpg" ? "jpeg" : ext;
  return `data:image/${mime};base64,${data.toString("base64")}`;
}

/** Shorten to at most `max` characters, ending on a whole word. */
function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.:;–-]+$/, "")}…`;
}

type OgCardProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
};

/** Shared 1200×630 social preview: text on the left, a framed screenshot peeking in from the right. */
export function OgCard({ eyebrow, title, description, image }: OgCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: ogColors.cream,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: image ? 600 : 1200,
          padding: "64px 0 56px 72px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: ogColors.jade,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: title.length > 28 ? 54 : 64,
              fontWeight: 700,
              lineHeight: 1.1,
              color: ogColors.ink,
            }}
          >
            {title}
          </div>
          {description ? (
            <div
              style={{
                display: "flex",
                marginTop: 24,
                fontSize: 26,
                lineHeight: 1.45,
                color: ogColors.charcoal,
              }}
            >
              {truncate(description, 120)}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: 10,
              background: ogColors.jade,
              color: ogColors.cream,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            J
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 24, fontWeight: 700, color: ogColors.ink }}>
              Ngoc (Jade) Hui
            </div>
            <div style={{ display: "flex", fontSize: 20, color: ogColors.charcoal }}>
              jade-hui-portfolio.vercel.app
            </div>
          </div>
        </div>
      </div>

      {image ? (
        <div
          style={{
            display: "flex",
            flex: 1,
            marginLeft: 48,
            paddingTop: 72,
            background: ogColors.mat,
            borderLeft: "1px solid rgba(15,27,23,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              marginLeft: 44,
              width: 640,
              height: 558,
              overflow: "hidden",
              borderTopLeftRadius: 18,
              border: "1px solid rgba(15,27,23,0.12)",
              borderRight: "none",
              borderBottom: "none",
              background: "#ffffff",
              boxShadow: "0 20px 50px rgba(15,27,23,0.25)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt=""
              width={640}
              height={558}
              style={{ objectFit: "cover", objectPosition: "left top" }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
