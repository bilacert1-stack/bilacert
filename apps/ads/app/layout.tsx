import type { Metadata } from "next";
import Script from "next/script";
import { getStructuredData, siteUrl } from "../site-data.mjs";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "South African Product Compliance & Licensing | BILACERT",
    template: "%s | BILACERT South Africa",
  },
  description:
    "South African regulatory licensing and product compliance support for NRCS LOA, ICASA Type Approval and local representation.",
  icons: { icon: "/assets/favicon.png" },
  applicationName: "BILACERT",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData()) }}
        />
        <Script src="/assets/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
