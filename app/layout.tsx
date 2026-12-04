import type { Metadata } from "next";
import "./globals.css";
import { PERSON, SITE_URL } from "@/lib/site";

const TITLE = `${PERSON.name} | ${PERSON.jobTitle}`;
const DESCRIPTION =
  "Ankuj Pandey, full-stack developer (TypeScript, React, Next.js, Node.js). See projects, experience and skills, and get in touch.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${PERSON.name}` },
  description: DESCRIPTION,
  applicationName: `${PERSON.name} Portfolio`,
  keywords: [
    "Ankuj Pandey",
    "Ankuj",
    "Ankuj Pandey developer",
    "Ankuj Pandey portfolio",
    "Full-Stack Developer",
    "Next.js developer",
    "Node.js developer",
    "TypeScript",
    "React",
  ],
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: `${PERSON.name} Portfolio`,
    type: "profile",
    firstName: "Ankuj",
    lastName: "Pandey",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: { icon: "/favicon2_ankuj.png" },
  // Paste the token from Google Search Console here (HTML tag method) to verify ownership.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Browser extensions (Grammarly, ColorZilla, dark-mode tools...) add attributes
    // to <html>/<body> before React loads; ignore those attribute-only mismatches.
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/my_image.png" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
