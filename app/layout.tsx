import type { Metadata } from "next";
import { profile } from "@/lib/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description: profile.description,
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.description,
    siteName: profile.name,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"], },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
