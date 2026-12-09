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
const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
});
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
  publisher: identity.name,
  category: "technology",
  keywords: [
    "embedded systems engineer",
    "firmware developer",
    "ESP32",
    "Teensy",
    "KiCad",
    "PCB design",
    "FreeCAD enclosure design",
    "freelance embedded engineer",
  ],
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { types: { "text/plain": "/llms.txt" } },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: "/",
    siteName: identity.name,
    type: "profile",
    locale: "en_IN",
    firstName: "Surya",
    lastName: "Shreevathsa",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ee" },
    { media: "(prefers-color-scheme: dark)", color: "#f4f2ee" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${inter.variable} ${mona.variable} ${bigShoulders.variable} ${martian.variable} ${spline.variable}`}
    >
      <head>
        <script
          // Before first paint: show the launch screen on the first visit of
          // the session (not for reduced motion). Loader.tsx takes over.
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!sessionStorage.getItem('launched')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('ld')}catch(e){}",
          }}
        />
        <noscript>
          <style>
            {
              ".reveal,.hero-name>span,.hero .fade-up,.hero .h-logo,.hero .h-tag,.hero .h-nav,.hero .p-intro,.hero .p-traits,.hero .p-cv,.hero .p-foot,.hero-portrait,.hero-panel{opacity:1!important;transform:none!important}"
            }
          </style>
        </noscript>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
