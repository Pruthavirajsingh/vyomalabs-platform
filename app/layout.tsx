import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Local Korinth Serial | headings only, medium max
const korinth = localFont({
  src: [
    {
      path: "../public/fonts/korinth/korinth-serial.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/korinth/korinth-serial.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-heading-family",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const figtree = Figtree({
  variable: "--font-sans-family",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vyoma Labs | Applied intelligence",
  description:
    "Applied AI for knowledge, software, language, and data. Discover the Vyoma Labs product portfolio, built for people and organisations across borders.",
  icons: {
    icon: "/logo.webp",
    shortcut: "/logo.webp",
    apple: "/logo.webp",
  },
  openGraph: {
    title: "Vyoma Labs | Applied intelligence",
    description:
      "Intelligence for a world of complex information. AI products across documents, software, language, and data.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

import { ThemeProvider } from "@/components/theme-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${figtree.variable} ${korinth.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/logo.webp" type="image/webp" sizes="any" />
        <link rel="shortcut icon" href="/logo.webp" type="image/webp" />
        <link rel="apple-touch-icon" href="/logo.webp" />
      </head>
      <body
        className={`${figtree.className} flex min-h-full flex-col font-normal text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <div className="page-grain" aria-hidden="true" />
        </ThemeProvider>
      </body>
    </html>
  );
}
