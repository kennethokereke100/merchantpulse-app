import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MerchantPulse",
  description:
    "Connect your Shopify store and get a personalized growth action plan in 60 seconds. Free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
