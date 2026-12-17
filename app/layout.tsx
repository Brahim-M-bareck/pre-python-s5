import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../public/assets/10.css/10.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Presentation environment",
  description: "10.css development environment smoke test.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="xp win10">{children}</body>
    </html>
  );
}
