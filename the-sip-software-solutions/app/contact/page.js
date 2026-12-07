import BusinessContact from "../BusinessContact";
import ContactForm from "../ContactForm";
import { googleMapsUrl, googleReviewUrl } from "../googleListing";
import { socialMetadata } from "../socialMetadata";
export const metadata = socialMetadata({
  path: "/contact",
  title: "Contact | Web Design in Jackson, MS | The Sip Web Studio",
  description: "Contact Wes at The Sip Web Studio about a website, redesign, or business system for your Jackson metro business.",
});
export default function Contact() { return <main id="main-content"><section className="section contact-section"><div className="wrap contact-grid"><div><p className="eyebrow">The Sip Web Studio</p><h1>Let’s plan <br /><em>your next step.</em></h1><p>Tell me about your business, current website, and what you want to improve. I’ll suggest a practical scope with no obligation to buy.</p><p>Serving Jackson, Ridgeland, Madison, Flowood, Brandon, Pearl, and Clinton, Mississippi.</p><a className="text-link email-link" href="mailto:wes@thesipwebstudio.com">wes@thesipwebstudio.com ↗</a><BusinessContact /><p>Open every day, 9:00 AM–5:00 PM.</p><p><a className="text-link" href={googleMapsUrl} target="_blank" rel="noopener">Find us on Google ↗</a> · <a className="text-link" href={googleReviewUrl} target="_blank" rel="noopener">Review us on Google ↗</a></p><p>For a website project, include your service area, page needs, timeline, and a link to your current site if you have one.</p></div><ContactForm /></div></section></main>; }
