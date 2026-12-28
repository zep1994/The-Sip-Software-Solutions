import BusinessContact from "./BusinessContact";
import FaqJsonLd from "./FaqJsonLd";
import { googleMapsUrl, googleProfileUrl, openingHoursSpecification } from "./googleListing";
import Link from "next/link";
import { socialMetadata } from "./socialMetadata";
import { ArrowText } from "@/components/ArrowIcons";

export function cityMetadata({ path, title, description }) {
  return socialMetadata({ path, title, description });
}

export default function CityLanding({ city, path, title, description, faqs, lead, sections }) {
  const pageUrl = `https://thesipwebstudio.com${path}`;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://thesipwebstudio.com/" },
      { "@type": "ListItem", position: 2, name: `Web design in ${city}, MS`, item: pageUrl },
    ],
  };
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "The Sip Web Studio",
    url: pageUrl,
    telephone: "+1-601-812-8079",
    email: "wes@thesipwebstudio.com",
    address: { "@type": "PostalAddress", addressLocality: "Jackson", addressRegion: "MS", postalCode: "39216", addressCountry: "US" },
    sameAs: [googleProfileUrl, googleMapsUrl],
    hasMap: googleMapsUrl,
    openingHoursSpecification,
    areaServed: `${city}, Mississippi`,
  };
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Web design in ${city}, MS`,
    description,
    url: pageUrl,
    areaServed: `${city}, Mississippi`,
    provider: { "@id": "https://thesipwebstudio.com/#studio" },
  };
  return (
    <main id="main-content" className="section wrap">
      <FaqJsonLd faqs={faqs} />
      <nav aria-label="Breadcrumb" className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Web design in {city}, MS</span></nav>
      <p className="eyebrow">Serving the Jackson metro</p>
      <h1>Web design for <br /><em>{city}, MS businesses.</em></h1>
      <p className="lead">{lead}</p>
      {sections.map(([heading, paragraphs]) => (
        <div className="case-grid" key={heading}>
          <h2>{heading}</h2>
          <div>{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
      ))}
      <div className="case-grid">
        <h2>Connect your website and local presence</h2>
        <div>
          <p>The Sip Web Studio, 601-812-8079, Jackson, MS 39216. Use that same name, phone number, and city on the website and on an eligible Google Business Profile.</p>
          <p>We can scope <Link href="/services/local-seo">local SEO in Jackson, MS</Link> with the website or after it. Read <Link href="/services/website-design">website design and development in Jackson, MS</Link> for the plan details: Essential is $45/mo, Dedicated is $65/mo, and Priority is $85/mo, with no setup fee and no long-term contract.</p>
          <p>Nearby pages: <Link href="/web-design-ridgeland-ms">Ridgeland</Link>, <Link href="/web-design-madison-ms">Madison</Link>, <Link href="/web-design-brandon-ms">Brandon</Link>, and <Link href="/web-design-flowood-ms">Flowood</Link>. For a completed Mississippi site, read the <Link href="/work/magnolia-mergers-acquisitions">Magnolia Mergers &amp; Acquisitions case study</Link>.</p>
        </div>
      </div>
      <div className="case-grid">
        <h3>A few good questions</h3>
        <div className="faq">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
      <BusinessContact />
      <Link className="button" href="/contact"><ArrowText>Discuss your {city} website</ArrowText></Link>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([localBusiness, service, breadcrumb]).replace(/</g, "\\u003c") }} />
    </main>
  );
}
