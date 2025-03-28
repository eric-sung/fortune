import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google'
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
  title: "Predictive Fortune | Discover Your Future Path",
  description: "Unlock the secrets of your future with our advanced predictive fortune tools. Get personalized insights, daily forecasts, and life path guidance based on ancient wisdom and modern analytics.",
  keywords: "predictive fortune, fortune telling, future prediction, life path, personal forecasts, destiny insights, fortune analytics",
  openGraph: {
    title: "Predictive Fortune | Discover Your Future Path",
    description: "Unlock the secrets of your future with our advanced predictive fortune tools. Get personalized insights, daily forecasts, and life path guidance.",
    url: "https://predictivefortune.com",
    siteName: "Predictive Fortune",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Predictive Fortune",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Predictive Fortune | Discover Your Future Path",
    description: "Unlock the secrets of your future with our advanced predictive fortune tools.",
    images: ["/twitter-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
      <GoogleAnalytics gaId="G-GDWPP92DP7" />
    </html>
  );
}
