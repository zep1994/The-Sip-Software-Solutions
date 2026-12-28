import Analytics from "./Analytics";
import BusinessContact from "./BusinessContact";
import { googleMapsUrl, googleProfileUrl, googleReviewUrl, openingHoursSpecification } from "./googleListing";
import { planOffers } from "./plans";
import "./globals.css";
import Link from "next/link";
import { ArrowText } from "@/components/ArrowIcons";

export const metadata = {
  metadataBase: new URL("https://thesipwebstudio.com"),

  title: {
    default: "Web Design & Development in Jackson, MS | The Sip Web Studio",
    template: "%s | The Sip Web Studio",
  },

  description:
    "Custom web design and web development for Jackson, Mississippi small businesses. Responsive websites, redesigns, local SEO foundations, and website care.",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thesipwebstudio.com/",
    siteName: "The Sip Web Studio",
    title: "Web Design in Jackson, MS | The Sip Web Studio",
    description:
      "Custom website design, web development, and redesigns for small businesses in Jackson and surrounding Mississippi communities.",
    images: [
      {
        url: "https://thesipwebstudio.com/social-card.png",
        width: 1200,
        height: 630,
        alt: "The Sip Web Studio — Web Design and Development",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "The Sip Web Studio | Jackson, MS",
    description:
      "Custom web design, web development, website redesigns, and ongoing website care.",
    images: ["https://thesipwebstudio.com/social-card.png"],
  },

  icons: {
    icon: "/studio-icon.svg",
  },

  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },

  robots: {
    index: true,
    follow: true,
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://thesipwebstudio.com/#studio",
      name: "The Sip Web Studio",
      url: "https://thesipwebstudio.com",
      image: "https://thesipwebstudio.com/social-card.png",
      email: "wes@thesipwebstudio.com",
      telephone: "+1-601-812-8079",
      address: { "@type": "PostalAddress", addressLocality: "Jackson", addressRegion: "MS", postalCode: "39216", addressCountry: "US" },
      sameAs: [googleProfileUrl, googleMapsUrl],
      hasMap: googleMapsUrl,
      openingHoursSpecification,
      logo: "https://thesipwebstudio.com/studio-icon.svg",
      priceRange: "$45–$85/mo",
      makesOffer: planOffers,
      founder: { "@id": "https://thesipwebstudio.com/about#wes" },
      areaServed: [
        "Jackson, Mississippi",
        "Ridgeland, Mississippi",
        "Madison, Mississippi",
        "Flowood, Mississippi",
        "Brandon, Mississippi",
        "Pearl, Mississippi",
        "Clinton, Mississippi",
      ],
      description:
        "Independent web design and development studio serving small businesses in Jackson and surrounding Mississippi communities. One flat monthly fee, from $45/mo to $85/mo, covers the online business tech Wes handles. No setup fee and no long-term contract.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Small business technology services",
        itemListElement: [
          "Web design and development",
          "Local SEO",
          "Website maintenance",
          "Hosting",
          "Google Business Profile optimization",
          "Lead capture and follow-up",
          "Review request systems",
          "Appointment automation",
          "Business workflow automation",
          "CRM and software integrations",
          "Custom business systems",
          "Reporting and KPI dashboards",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://thesipwebstudio.com/#website",
      url: "https://thesipwebstudio.com",
      name: "The Sip Web Studio",
      publisher: { "@id": "https://thesipwebstudio.com/#studio" },
      inLanguage: "en-US",
    }
  ],
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap nav">
            <Link
              href="/"
              className="wordmark"
              aria-label="The Sip Web Studio home"
            >
              the sip<span>WEB STUDIO</span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/services/website-design">Web design</Link>
              <Link href="/services">Services</Link>
              <Link href="/#portfolio">Work</Link>
              <Link href="/about">About</Link>
              <Link href="/#pricing">Pricing</Link>
              <Link className="nav-cta" href="/contact">
                <ArrowText>Free growth review</ArrowText>
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="wrap footer">
          <Link href="/" className="wordmark">
            the sip<span>WEB STUDIO</span>
          </Link>
          <p>Web design and development for Jackson and surrounding Mississippi communities.<br /><Link href="/services/website-design">Website design</Link> · <Link href="/services/local-seo">Local SEO</Link> · <Link href="/services/crm-integrations">CRM integration</Link> · <Link href="/services/business-automation">Automation</Link> · <Link href="/services/custom-business-systems">Custom software</Link> · <Link href="/services/reporting-dashboards">Reporting dashboards</Link><br /><Link href="/about">About Wes</Link> · <Link href="/contact">Contact</Link> · Areas we serve: <Link href="/web-design-ridgeland-ms">Ridgeland</Link> · <Link href="/web-design-madison-ms">Madison</Link> · <Link href="/web-design-brandon-ms">Brandon</Link> · <Link href="/web-design-flowood-ms">Flowood</Link><br /><Link href="/services">All services</Link> · <Link href="/services/google-business-profile#disclosure">Google profile disclosure</Link></p>
          <BusinessContact />
          <p><a href={googleMapsUrl} target="_blank" rel="noopener"><ArrowText>Find us on Google</ArrowText></a> · <a href={googleReviewUrl} target="_blank" rel="noopener"><ArrowText>Review us on Google</ArrowText></a></p>
          <p>© {new Date().getFullYear()} The Sip Web Studio</p>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
