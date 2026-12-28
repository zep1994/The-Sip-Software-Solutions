import Link from "next/link";
import { services, serviceGroups, serviceHref } from "./data";
import { primaryServices } from "./search-content";
import { ArrowText } from "@/components/ArrowIcons";

const servicesTitle = "Design & Development Services in Jackson, MS | The Sip Web Studio";
const servicesDescription = "Compare web design, web development, redesign, local SEO, and website care services for Jackson, MS businesses, plus scoped automation and software projects.";
const servicesSocialDescription = "Compare website projects, local SEO, and care plans for Jackson businesses, with additional software services available.";

export const metadata = {
  title: { absolute: servicesTitle },
  description: servicesDescription,
  alternates: { canonical: "/services" },
  twitter: { card: "summary_large_image", title: servicesTitle, description: servicesSocialDescription, images: ["/social-card.png"] },
  openGraph: { type: "website", siteName: "The Sip Web Studio", title: servicesTitle, description: servicesSocialDescription, url: "/services", images: [{ url: "/social-card.png", width: 1200, height: 630, alt: "The Sip Web Studio" }] },
};

export default function ServicesPage() {
  return (
    <main id="main-content">
      <section className="section wrap">
        <div className="case-hero">
          <p className="eyebrow">Website projects &amp; ongoing support</p>
          <h1>Website design &amp; development services <br /><em>for Jackson, MS businesses.</em></h1>
          <p className="lead">Plan a new business website, redesign an existing site, or arrange local SEO and website care after launch. Essential is $45/mo, Dedicated is $65/mo, and Priority is $85/mo. CRM setup is available with those plans.</p>
          <div className="actions">
            <Link className="button" href="/#contact"><ArrowText>Get a free business growth review</ArrowText></Link>
            <a className="text-link" href="#service-prices"><ArrowText direction="down">Compare services and pricing</ArrowText></a>
          </div>
        </div>
        <p className="service-intro">Serving Jackson, Madison, Ridgeland, Brandon, Flowood, Pearl, and Clinton. Work directly with Wes on a defined scope. Essential is $45/mo, Dedicated is $65/mo, and Priority is $85/mo, with no setup fee, no long-term contract, cancel anytime; site export available on request. Hosting and the first year of a domain are included. See <Link href="/services/crm-integrations">CRM setup, integration, and audits in Jackson, MS</Link>, available with those plans. City pages: <Link href="/web-design-ridgeland-ms">Ridgeland</Link>, <Link href="/web-design-madison-ms">Madison</Link>, <Link href="/web-design-brandon-ms">Brandon</Link>, <Link href="/web-design-flowood-ms">Flowood</Link>.</p>
        <section aria-labelledby="primary-services"><h2 id="primary-services">Four ways to improve<br /><em>your business technology.</em></h2><div className="service-catalog">{primaryServices.map(service => <article key={service.slug}><h3><Link href={serviceHref(service.slug)}>{service.title}</Link></h3><p>{service.description}</p><Link className="text-link" href={serviceHref(service.slug)}><ArrowText>View scope and project details</ArrowText></Link></article>)}</div></section>
        <nav className="service-jump-links" aria-label="Service categories">
          {serviceGroups.map(group => <a key={group.title} href={`#${group.slugs[0]}`}><ArrowText direction="down">{group.title}</ArrowText></a>)}
        </nav>
        <section className="service-price-overview" id="service-prices" aria-labelledby="prices-title">
          <p className="eyebrow">Your options at a glance</p>
          <h2 id="prices-title">Services & <em>pricing.</em></h2>
          <p>Open any service to see its deliverables, scope, examples, and frequently asked questions.</p>
          <div className="price-directory">
            {serviceGroups.map(group => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.slugs.map(slug => {
                  const service = services.find(item => item.slug === slug);
                  return <li key={slug}><Link href={serviceHref(slug)}><span><ArrowText>{service.title}</ArrowText></span><span><strong>{service.price}</strong><small>{service.unit}</small></span></Link></li>;
                })}</ul>
              </div>
            ))}
          </div>
        </section>
        {serviceGroups.map(group => (
          <section className="service-category" id={group.slugs[0]} key={group.title}>
            <div className="section-heading"><h2>{group.title}</h2><p>{group.description}</p></div>
            <div className="service-catalog">
              {group.slugs.map(slug => {
                const service = services.find(item => item.slug === slug);
                return <article key={slug}>
                  <h3><Link href={serviceHref(slug)}>{service.title}</Link></h3>
                  <p className="catalog-price"><strong>{service.price}</strong><span>{service.unit}</span></p>
                  <p>{service.description}</p>
                  <Link className="text-link" href={serviceHref(slug)}><ArrowText>Explore {service.title}</ArrowText></Link>
                </article>;
              })}
            </div>
          </section>
        ))}
        <div className="care-row"><p>Not sure where to start? Tell me what is taking time or costing you inquiries. Your free review gives you a practical starting point and a recommendation.</p><Link className="button" href="/#contact"><ArrowText>Request your free review</ArrowText></Link></div>
      </section>
    </main>
  );
}
