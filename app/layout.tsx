import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Endpoint Security Comparison 2026 - Kaspersky Style",
  description:
    "Kaspersky vs AsiaInfo Security vs Leagsoft - Endpoint security comparison 2026 with Kaspersky-style neon UI."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}



