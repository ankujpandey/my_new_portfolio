import { fetchGithubRepos } from "@/lib/github";
import { PERSON, SITE_URL } from "@/lib/site";
import { PortfolioV2 } from "./portfolio";

// Re-build this page at most once an hour so the GitHub grid stays fresh.
export const revalidate = 3600;

// Structured data so Google can tie this site to the person "Ankuj Pandey".
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PERSON.name,
      url: SITE_URL,
      image: PERSON.image,
      jobTitle: PERSON.jobTitle,
      description: PERSON.description,
      worksFor: { "@type": "Organization", name: PERSON.worksFor },
      alumniOf: { "@type": "CollegeOrUniversity", name: PERSON.alumniOf },
      address: { "@type": "PostalAddress", addressCountry: PERSON.country },
      knowsAbout: PERSON.knowsAbout,
      sameAs: PERSON.sameAs,
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: `${PERSON.name} | ${PERSON.jobTitle}`,
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${PERSON.name} Portfolio`,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default async function HomePage() {
  const repos = await fetchGithubRepos();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioV2 repos={repos} />
    </>
  );
}
