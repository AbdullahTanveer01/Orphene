import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Orphene Workspace",
  description: "Pressure monitoring frontend built with Next.js and Tailwind",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
