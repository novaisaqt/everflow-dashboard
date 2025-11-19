import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Everflow Recruitment OS",
  description: "AI-powered recruitment automation dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 text-slate-900">
        {children}
      </body>
    </html>
  );
}
