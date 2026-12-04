/** Single source of truth for SEO data shared by metadata, JSON-LD, sitemap and robots. */
export const SITE_URL = "https://ankujpandeydev.vercel.app";

export const PERSON = {
  name: "Ankuj Pandey",
  jobTitle: "Full-Stack Developer",
  description:
    "Ankuj Pandey is a full-stack developer in India building TypeScript, React, Next.js and Node.js products, including multi-channel campaign platforms (SMS, RCS, Email, WhatsApp) and payment integrations.",
  image: `${SITE_URL}/my_image.png`,
  worksFor: "Credme",
  alumniOf: "University of Delhi",
  country: "IN",
  sameAs: [
    "https://github.com/ankujpandey",
    "https://www.linkedin.com/in/ankuj-pandey",
    "https://www.instagram.com/ankujpandey/",
  ],
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "MySQL",
    "PostgreSQL",
    "Redis",
    "AWS",
    "Full-stack development",
  ],
} as const;
