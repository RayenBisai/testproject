import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bibliotheek Brasserskade",
  description: "Uitleensysteem voor de schoolbibliotheek",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

export function Navbar() {
  return (

        <header className="flex flex-col gap-3 border-b border-white/20 pb-3 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#c7d7f2]">De Bibliotheek</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-[1.7rem]">Bibliotheek</h1>
          </div>

          <nav aria-label="Hoofdnavigatie">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] leading-none text-[#e5efff] sm:text-xs">
              <li><a href="/" className="transition-colors hover:text-[#c5d9ff]">Home</a></li>
              <li><a href="/boeken" className="transition-colors hover:text-[#c5d9ff]">Boeken</a></li>
              <li><a href="/lening" className="transition-colors hover:text-[#c5d9ff]">Mijn leningen</a></li>
              <li><a href="/signin" className="transition-colors hover:text-[#c5d9ff]">Sign in</a></li>
              <li><a href="/login" className="transition-colors hover:text-[#c5d9ff]">Log in</a></li>
            </ul>
          </nav>
        </header>

          )
}