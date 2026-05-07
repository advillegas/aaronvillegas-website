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
  metadataBase: new URL("https://aaronvillegas.com"),
  title: {
    default: "Aaron Villegas",
    template: "%s · Aaron Villegas",
  },
  description: "Personal site of Aaron Villegas.",
  openGraph: {
    title: "Aaron Villegas",
    description: "Personal site of Aaron Villegas.",
    url: "https://aaronvillegas.com",
    siteName: "Aaron Villegas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaron Villegas",
    description: "Personal site of Aaron Villegas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-100">
        {children}
      </body>
    </html>
  );
}
