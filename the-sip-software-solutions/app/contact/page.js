import BusinessContact from "../BusinessContact";
import ContactForm from "../ContactForm";
import FaqJsonLd from "../FaqJsonLd";
import { googleMapsUrl, googleReviewUrl, formatOpeningHours } from "../googleListing";
import { socialMetadata } from "../socialMetadata";

export const metadata = socialMetadata({
  path: "/contact",
  title: "Contact | Web Design in Jackson, MS | The Sip Web Studio",
  description: "Contact Wes at The Sip Web Studio about a website, redesign, or business system for your Jackson metro business.",
});

const websiteCost = "The website plan is $85/mo with no setup fee, no contract, cancel anytime. It includes a custom website build, hosting, a free domain for the first year, basic Google and local SEO upkeep, and support. Up to 3 changes a month are included, then $75/hr. Your proposal confirms the page list, revisions, and content responsibilities.";

export default function Contact() {
  const hours = formatOpeningHours();
  const faqs = [
    [
      "How fast do you reply?",
      `You hear back from me. I read inquiries during open hours, ${hours}. The form opens an email draft for you to send, or you can email wes@thesipwebstudio.com, and I answer that message myself.`,
    ],
    [
      "Which areas do you serve?",
      "The studio serves the Jackson metro and businesses across Mississippi, including Jackson, Ridgeland, Madison, Flowood, Brandon, Pearl, and Clinton.",
    ],
    [
      "What happens after I reach out?",
      "The form opens a draft in your email app. Send that draft, and I’ll suggest a practical scope with no obligation to buy. For a website project, include your service area, page needs, timeline, and a link to your current site if you have one.",
    ],
    [
      "How much does a website cost?",
      websiteCost,
    ],
  ];
  return (
    <main id="main-content">
      <FaqJsonLd faqs={faqs} />
      <section className="section contact-section">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">The Sip Web Studio</p>
            <h1>Let’s plan <br /><em>your next step.</em></h1>
            <p>Tell me about your business, current website, and what you want to improve. I’ll suggest a practical scope with no obligation to buy.</p>
            <p>Serving Jackson, Ridgeland, Madison, Flowood, Brandon, Pearl, and Clinton, Mississippi.</p>
            <a className="text-link email-link" href="mailto:wes@thesipwebstudio.com">wes@thesipwebstudio.com ↗</a>
            <BusinessContact />
            <p>Open {hours}.</p>
            <p><a className="text-link" href={googleMapsUrl} target="_blank" rel="noopener">Find us on Google ↗</a> · <a className="text-link" href={googleReviewUrl} target="_blank" rel="noopener">Review us on Google ↗</a></p>
            <p>For a website project, include your service area, page needs, timeline, and a link to your current site if you have one.</p>
          </div>
          <ContactForm />
        </div>
        <div className="wrap contact-faq">
          <h2>A few good <em>questions.</em></h2>
          <div className="faq">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
