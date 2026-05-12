import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Inventory Anomaly Detector — Catch Stockouts Before They Happen",
  description: "AI-powered anomaly detection for Shopify inventory patterns. Predict stockouts and identify suspicious inventory movements across 100+ SKUs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3ac32e55-35f5-4d76-bd08-41cd336a7b3e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
