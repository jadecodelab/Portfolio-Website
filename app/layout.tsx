import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ScrollReveal } from "@/components/ScrollReveal";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const siteDescription =
  "Portfolio of Ngoc (Jade) Hui, a Computer Science student at Cal State East Bay building full-stack apps, grounded in a UX/UI design background.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jade-hui-portfolio.vercel.app"),
  title: "Ngoc (Jade) Hui | Full-stack Developer",
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: "Ngoc (Jade) Hui",
    title: "Ngoc (Jade) Hui | Full-stack Developer",
    description: siteDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // ScrollReveal adds .reveal-ready to <html> on the client, hence suppressHydrationWarning
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} min-h-screen bg-cream font-sans text-charcoal antialiased`}
      >
        <ScrollReveal />
        <div className="flex min-h-screen flex-col">
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
