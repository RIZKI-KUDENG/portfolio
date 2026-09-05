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
  metadataBase: new URL("https://portfolio-rizki-kudeng.vercel.app"),
  title: {
    template: "%s | Rizki Kudeng",
    default: "Rizki Kudeng — Full Stack Developer",
  },
  description:
    "Portfolio of Rizki Kudeng, a Full Stack Developer specializing in reliable web applications, SaaS platforms, and real-time business systems.",
  keywords: [
    "Rizki Kudeng",
    "Full Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React Developer",
    "Laravel Developer",
    "Indonesia Web Developer",
  ],
  authors: [{ name: "Rizki Kudeng", url: "https://github.com/RIZKI-KUDENG" }],
  creator: "Rizki Kudeng",
  openGraph: {
    title: "Rizki Kudeng — Full Stack Developer",
    description:
      "Production software systems, SaaS architectures, and engineering case studies.",
    url: "https://portfolio-rizki-kudeng.vercel.app/",
    siteName: "Rizki Kudeng Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rizki Kudeng Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rizki Kudeng — Full Stack Developer",
    description:
      "Production software systems, SaaS architectures, and engineering case studies.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (sessionStorage.getItem('rizki_portfolio_visited')) {
                  document.documentElement.classList.add('portfolio-visited');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-[#f4f0ea] text-black min-h-screen selection:bg-yellow-300 selection:text-black overflow-x-hidden`}
      >
        <div className="fixed inset-0 pointer-events-none z-0 neo-grid-pattern opacity-40" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
