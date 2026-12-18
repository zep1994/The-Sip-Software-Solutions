import Image from "next/image";
import Link from "next/link";
import { socialMetadata } from "../socialMetadata";

const title = "About Wes Matlock | Jackson, MS | The Sip Web Studio";
const description = "Meet Wes Matlock, founder of The Sip Web Studio in Jackson, MS. He builds websites for Jackson-area businesses and works with you directly.";

export const metadata = socialMetadata({
  path: "/about",
  title,
  description,
});

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://thesipwebstudio.com/about#wes",
  name: "Wes Matlock",
  jobTitle: "Founder",
  image: "https://thesipwebstudio.com/images/wes-matlock.jpg",
  url: "https://thesipwebstudio.com/about",
  worksFor: {
    "@id": "https://thesipwebstudio.com/#studio",
    name: "The Sip Web Studio",
  },
};

export default function About() {
  return (
    <main id="main-content" className="section wrap">
      <p className="eyebrow">The Sip Web Studio</p>
      <h1>Meet the developer <br /><em>behind your website.</em></h1>
      <div className="case-grid">
        <div>
          <h2 id="wes">Hey, I’m Wes.</h2>
          <Image
            className="founder-portrait"
            src="/images/wes-matlock.jpg"
            alt="Wes Matlock, founder of The Sip Web Studio in Jackson, MS"
            width={250}
            height={250}
            priority
            sizes="250px"
          />
        </div>
        <div>
          <p>I’m Wes Matlock, founder of The Sip Web Studio in Jackson, Mississippi. When you work with the studio, you work directly with me from planning through launch. I write the pages, I build them, and I am the person who answers.</p>
          <p>I taught myself C# in Unity while building a VR language-learning app. I learned the language because that app needed it, and Unity was where the app lived. Staying with the project until it worked turned into a love of application development. I like taking an idea and making software a person can open and use.</p>
          <p>I earned a scholarship to Flatiron School in New York. That was my chance to study software with more depth than I could give it alone. After Flatiron, I took my first developer job in New York City. That was the first time application development was my job.</p>
          <p>Then I came back home to Mississippi to build websites for Jackson-area businesses. I wanted a local owner to have a site that says what you do, where you work, and how to get in touch, built by someone who lives here. Jackson is home. Ridgeland, Madison, Brandon, Flowood, and the rest of the metro are the places I write for.</p>
          <p>We start with what your customers need to know: your services, where you work, examples of your work, and how to contact you. Your proposal sets out the pages, features, revisions, and handoff before development begins.</p>
        </div>
      </div>
      <div className="case-grid">
        <h2>How Sip works</h2>
        <div>
          <p>One flat monthly fee covers the online tech Wes handles for your business. Essential is $45/mo, Dedicated is $65/mo, and Priority is $85/mo, with no setup fee, no long-term contract, cancel anytime. Every plan includes a custom website, hosting, a domain for the first year, Google Business Profile setup, and contact forms. Dedicated adds a 24-hour turnaround, monthly upkeep, and ongoing small-business automations. Priority adds on-call access to Wes and same-day handling. Heavy custom software and full CRM migrations are separate quotes. Sip Office Starter is $499 setup plus $79/mo support. Sip Office Pro is $1,250 setup plus $149/mo support, built on Odoo, and Odoo’s own fees are separate.</p>
          <p>After you write, I read what you sent and suggest a practical scope. There is no obligation to buy. If we go ahead, the proposal names the pages, the revisions, and the handoff before development begins. You can follow the work because you are talking to the person doing it.</p>
          <p>Here is where to read the plan, see the cities, or start a project.</p>
          <div className="story-links">
            <Link href="/services/website-design">Website design</Link>
            <Link href="/web-design-ridgeland-ms">Ridgeland</Link>
            <Link href="/web-design-madison-ms">Madison</Link>
            <Link href="/web-design-brandon-ms">Brandon</Link>
            <Link href="/web-design-flowood-ms">Flowood</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/work/magnolia-mergers-acquisitions">Magnolia project</Link>
          </div>
        </div>
      </div>
      <Link className="button about-cta" href="/contact">Tell me about your project ↗</Link>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
