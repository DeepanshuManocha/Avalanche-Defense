import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avalanche Defense | Snowflake Games",
  description: "Avalanche Defense telemetry-ready game with Snowflake analytics integration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="dark antialiased">{children}</body>
    </html>
  );
}
