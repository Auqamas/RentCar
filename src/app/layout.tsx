import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { seoKeywords, site } from "@/lib/site";
import "./globals.css";

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  applicationName: site.name,
  title: {
    default: `${site.name} | Rent a Car in Lahore`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  keywords: [...seoKeywords],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Rent a Car in Lahore`,
    description: site.description,
    images: [{ url: "cars/range-rover.jpg", alt: "Ali Baba Rent a Car fleet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Rent a Car in Lahore`,
    description: site.description,
    images: ["cars/range-rover.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png", sizes: "722x506" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/logo.png",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black pb-20 text-white">
        <LocalBusinessJsonLd />
        {children}
      </body>
    </html>
  );
}
