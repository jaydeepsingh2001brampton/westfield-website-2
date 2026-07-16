import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import GoogleTags from "@/components/GoogleTags";
import { images } from "@/lib/images";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl("/")),
  alternates: {
    canonical: getSiteUrl("/"),
  },
  title: "Westfield by Great Gulf | New Detached Homes in Brampton",
  description:
    "Westfield by Great Gulf is a master-planned Brampton community offering 38' single detached homes with family-sized floorplans and future neighbourhood amenities. Pricing from $1,254,990.",
  keywords: [
    "Westfield by Great Gulf",
    "Westfield Brampton",
    "Great Gulf Westfield",
    "New detached homes in Brampton",
    "38 detached homes Brampton",
    "Brampton pre-construction homes",
    "New homes in Brampton",
    "Great Gulf homes Brampton",
    "Detached homes for sale Brampton",
    "New construction homes Brampton",
  ].join(", "),
  openGraph: {
    title: "Westfield by Great Gulf | New Detached Homes in Brampton",
    description:
      "Master-planned Brampton community offering 38' single detached homes. Register for price list and floor plans.",
    type: "website",
    url: getSiteUrl("/"),
    locale: "en_CA",
    images: [
      {
        url: images.hero,
        width: 1200,
        height: 630,
        alt: "Westfield by Great Gulf new detached homes in Brampton",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [images.hero],
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://ewzutahmskuhbsalpygn.supabase.co" />
        <link rel="dns-prefetch" href="https://ewzutahmskuhbsalpygn.supabase.co" />
      </head>
      <body
        className={`${playfair.variable} ${sourceSans.variable} antialiased min-h-screen flex flex-col`}
      >
        <GoogleTags />
        {process.env.NEXT_PUBLIC_GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        {children}
      </body>
    </html>
  );
}
