import CityLanding, { cityMetadata } from "../CityLanding";
import { cityHostingParagraph, cityIncludesParagraph, cityLead, cityTitle, cityWebsiteCost, seoSplit } from "../plans";

const description = "Custom websites for Flowood, MS businesses along Lakeland Drive. Plans from $45/mo, no setup fee, cancel anytime. Work with Wes.";
const faqs = [
  ["How much does a Flowood small business website cost?", cityWebsiteCost("Flowood")],
  ["Do I need a Flowood storefront?", "No. Many Flowood businesses meet customers at a Lakeland Drive location or travel to them. The website should say which of those is true."],
  ["Can the site cover Jackson and Brandon?", "Yes. Flowood draws customers from Jackson, across the Pearl River, and from Brandon farther east on I-20. We write the service area you actually cover."],
  ["Does this include local SEO?", seoSplit],
];

export const metadata = cityMetadata({
  path: "/web-design-flowood-ms",
  title: cityTitle("Flowood"),
  description,
});

export default function Flowood() {
  return (
    <CityLanding
      city="Flowood"
      path="/web-design-flowood-ms"
      title={cityTitle("Flowood")}
      description={description}
      faqs={faqs}
      lead={cityLead("Flowood")}
      sections={[
        ["Explain where you work", [
          "Flowood is the Rankin County commercial strip between Jackson and Brandon, east of the Pearl River. Lakeland Drive is where many clinics, restaurants, and service companies expect to be found.",
          "A visitor coming from Jackson needs to know whether you are on that Lakeland Drive corridor, whether you travel, and how to request the next step. A list of city names does not answer that.",
          "We plan the pages around the work you take. A medical or professional office can explain services and how to book. A trade can explain the jobs it accepts in Flowood, Brandon, and Jackson.",
        ]],
        ["Plan the website before the build", [
          "You work directly with Wes at The Sip Web Studio, from the first conversation through launch. The written proposal sets the page list, who provides the words and photos, how many revisions are included, and what has to be finished before the site goes live.",
          "Design covers the layout, navigation, type, and the use of your real photographs. Development turns that plan into pages that work on a phone and on a larger screen, including the contact form and click-to-call link.",
          cityHostingParagraph,
        ]],
        ["What the monthly plans include", [
          cityIncludesParagraph,
          "You keep ownership of your domain. The domain is registered in your name. If you cancel, the site and hosting stay with The Sip; a full site export is $500 before month 6, $250 in months 6–11, or free after 12 months.",
          "If you already have a website, we look at the current addresses and the pages that still help customers. Useful URLs can stay. When an address has to change, the scope includes a permanent redirect.",
        ]],
      ]}
    />
  );
}
