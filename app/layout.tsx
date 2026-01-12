// app/layout.tsx
"use client";

import "./globals.css";
import Navbar from "@/components/Navbar";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        {!isDashboard && <Navbar />}
        {children}
      </body>
    </html>
  );
}
