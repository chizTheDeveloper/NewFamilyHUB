import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The FamilyHUB Foundation",
    template: "%s | The FamilyHUB Foundation"
  },
  description: "An open source organization with a community of contributors, mentors and individuals interested in supporting and guiding immigrant families in finding stability in Canada.",
  keywords: ["immigrant families", "support", "community", "Canada", "integration", "resources"],
  authors: [{ name: "The FamilyHUB Foundation" }],
  creator: "The FamilyHUB Foundation",
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "The FamilyHUB Foundation",
    title: "The FamilyHUB Foundation",
    description: "Supporting immigrant families in finding stability in Canada",
  },
  twitter: {
    card: "summary_large_image",
    title: "The FamilyHUB Foundation",
    description: "Supporting immigrant families in finding stability in Canada",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
