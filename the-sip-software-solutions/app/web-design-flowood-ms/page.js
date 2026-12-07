import CityLanding, { cityMetadata } from "../CityLanding";

const description = "Custom websites for Flowood, MS businesses along Lakeland Drive. $85/mo, no setup fee, no contract. Work with Wes.";
const faqs = [
  ["How much does a Flowood small business website cost?", "The website plan is $85/mo with no setup fee and no contract. It includes a custom website, hosting, a free domain for the first year, basic Google and local SEO upkeep, and support. Up to 3 changes a month are included, then $75/hr."],
  ["Do I need a Flowood storefront?", "No. Many Flowood businesses meet customers at a Lakeland Drive location or travel to them. The website should say which of those is true."],
  ["Can the site cover Jackson and Brandon?", "Yes. Flowood draws customers from Jackson, across the Pearl River, and from Brandon farther east on I-20. We write the service area you actually cover."],
  ["Does this include local SEO?", "Basic Google and local SEO upkeep is included in the $85/mo plan. Advanced local SEO and Google Business Profile growth are a custom quote."],
];

export const metadata = cityMetadata({
  path: "/web-design-flowood-ms",
  title: "Web Design in Flowood, MS | $85/mo | The Sip Web Studio",
  description,
});

export default function Flowood() {
  return (
    <CityLanding
      city="Flowood"
      path="/web-design-flowood-ms"
      title="Web Design in Flowood, MS | $85/mo | The Sip Web Studio"
      description={description}
      faqs={faqs}
      lead="Give Flowood customers a clear view of your services and a straightforward way to reach you. The website plan is $85/mo, with no setup fee and no contract."
      sections={[
        ["Explain where you work", [
          "Flowood is the Rankin County commercial strip between Jackson and Brandon, east of the Pearl River. Lakeland Drive is where many clinics, restaurants, and service companies expect to be found.",
          "A visitor coming from Jackson needs to know whether you are on that Lakeland Drive corridor, whether you travel, and how to request the next step. A list of city names does not answer that.",
          "We plan the pages around the work you take. A medical or professional office can explain services and how to book. A trade can explain the jobs it accepts in Flowood, Brandon, and Jackson.",
        ]],
        ["Plan the website before the build", [
          "You work directly with Wes at The Sip Web Studio, from the first conversation through launch. The written proposal sets the page list, who provides the words and photos, how many revisions are included, and what has to be finished before the site goes live.",
          "Design covers the layout, navigation, type, and the use of your real photographs. Development turns that plan into pages that work on a phone and on a larger screen, including the contact form and click-to-call link.",
          "Hosting, a free domain for the first year, basic local SEO upkeep, and support are included. Up to 3 changes a month are included, then $75/hr. There is no setup fee and no contract.",
        ]],
        ["What the website plan includes", [
          "The $85/mo plan covers the custom website: responsive layouts, service descriptions, service-area content, a contact form, click-to-call, and page titles and descriptions. Before launch we check navigation, the form, and how the agreed pages read on a smaller screen.",
          "You keep ownership of your domain. The domain is registered in your name. If you cancel, the site and hosting stay with The Sip; a full site export is $500 before month 6, $250 in months 6–11, or free after 12 months.",
          "If you already have a website, we look at the current addresses and the pages that still help customers. Useful URLs can stay. When an address has to change, the scope includes a permanent redirect.",
        ]],
      ]}
    />
  );
}
