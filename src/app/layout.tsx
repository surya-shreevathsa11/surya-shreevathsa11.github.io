import type { Metadata, Viewport } from "next";
import {
  Big_Shoulders,
  Inter,
  Martian_Mono,
  Mona_Sans,
  Spline_Sans_Mono,
} from "next/font/google";
import { identity, seo } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mona = Mona_Sans({ subsets: ["latin"], variable: "--font-mona" });
const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-big",
});
const martian = Martian_Mono({ subsets: ["latin"], variable: "--font-martian" });
const spline = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline",
});

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${identity.name}, ${identity.role}. Open to freelance, contract and full-time roles.`,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  applicationName: identity.name,
  authors: [{ name: identity.name, url: identity.linkedin }],
  creator: identity.name,
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: "/",
    siteName: identity.name,
    type: "profile",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f2ee",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mona.variable} ${bigShoulders.variable} ${martian.variable} ${spline.variable}`}
    >
      <head>
        <noscript>
          <style>
            {
              ".reveal{opacity:1!important;transform:none!important}.loader{display:none!important}.hero-in *{opacity:1!important;transform:none!important}"
            }
          </style>
        </noscript>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
