import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";
import SmoothAnchors from "../components/SmoothAnchors";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saitip's Portfolio",
  description: "Saitip – Web Developer specializing in WordPress, front-end development, and technical SEO.",
  keywords: [
    'Web Developer',
    'WordPress Developer',
    'Next.js',
    'React',
    'Custom WordPress Theme',
    'Technical SEO',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Saitip Portfolio',
    title: 'Saitip | Web Developer & WordPress Developer',
    description:
      'Web Developer specializing in WordPress development, front-end development, and technical SEO.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saitip | Web Developer & WordPress Developer',
    description: 'Selected work and experience in web development.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Saitip',
    jobTitle: 'Web Developer',
    knowsAbout: [
      'WordPress Development',
      'Front-end Development',
      'Technical SEO',
      'Next.js',
      'React',
    ],
    url: 'https://saitips-portfolio.vercel.app/',
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
        <SmoothAnchors />
      </body>
    </html>
  );
}
