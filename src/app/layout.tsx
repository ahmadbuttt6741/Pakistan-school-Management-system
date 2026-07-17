import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pakistan School Management System | پاکستان سکول مینجمنٹ سسٹم",
  description: "Complete School Management System for Pakistani Educational Institutions - FBISE, BISE Compatible",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
