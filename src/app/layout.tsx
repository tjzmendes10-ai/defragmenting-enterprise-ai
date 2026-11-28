import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { site } from "@/site.config";
import "./globals.css";

// Same fonts as thomas-mendes.com: Manrope for headlines, DM Sans for body.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.title,
    title: site.title,
    description: site.description,
    locale: "en_AU",
    images: [
      {
        url: "og.png",
        width: 1200,
        height: 630,
        alt: "Defragmenting enterprise AI: from scattered pilots to AI that works together.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#02070a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${manrope.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Lets the CSS hide fade-in content only when JS can reveal it again. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
