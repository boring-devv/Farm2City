import "./globals.css";
import type { ReactNode } from "react";
import { Providers } from "./Providers";
import { Navbar } from "@/components/layout/Navbar";
import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Farm2City",
  description: "Fresh food. Fair prices. Direct from source.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full bg-plantainCream">
      <body className="min-h-full font-body text-earthBrown antialiased">
        <Providers>
          <div className="min-h-screen flex flex-col pb-12 md:pb-0">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <BottomNav />
          </div>
        </Providers>
      </body>
    </html>
  );
}
