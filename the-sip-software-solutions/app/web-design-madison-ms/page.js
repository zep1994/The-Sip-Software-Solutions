import CityLanding, { cityMetadata } from "../CityLanding";
import { cityHostingParagraph, cityIncludesParagraph, cityLead, cityTitle, cityWebsiteCost, seoSplit } from "../plans";

const description = "Custom websites for Madison, MS businesses near Old Canton Road. Plans from $45/mo, no setup fee, cancel anytime. Work with Wes.";
const faqs = [
  ["How much does a Madison small business website cost?", cityWebsiteCost("Madison")],
  ["Do I need a Madison storefront?", "No. A Madison business can serve Annandale, Reunion, and households along Old Canton Road without listing a public shop. The site should say where you work."],
  ["Can the site cover Ridgeland and Jackson?", "Yes. Madison customers often also look in Ridgeland, just south, and in Jackson. We describe that real service area instead of publishing the same page three times."],
  ["Does this include local SEO?", seoSplit],
];

export const metadata = cityMetadata({
  path: "/web-design-madison-ms",
  title: cityTitle("Madison"),
  description,
});

export default function Madison() {
  return (
    <CityLanding
      city="Madison"
      path="/web-design-madison-ms"
      title={cityTitle("Madison")}
      description={description}
      faqs={faqs}
      lead={cityLead("Madison")}
      sections={[
        ["Explain where you work", [
          "Madison is the Madison County community north of Ridgeland, reached by I-55 and Old Canton Road. Households in Annandale and Reunion, and businesses along that road, need a plain explanation of what you offer and how to get in touch.",
          "We do not copy one page for Madison and another identical page for Ridgeland or Jackson. The useful page names the services and the area you cover.",
          "A home-service company can show the neighborhoods it travels to. A professional office can explain the consultation and who it is for. The page list is agreed before design begins.",
        ]],
        ["Plan the website before the build", [
          "You work directly with Wes at The Sip Web Studio, from the first conversation through launch. The written proposal sets the page list, who provides the words and photos, how many revisions are included, and what has to be finished before the site goes live.",
          "Design covers the layout, navigation, type, and the use of your real photographs. Development turns that plan into pages that work on a phone and on a larger screen. The contact form and click-to-call link are reviewed before launch.",
          cityHostingParagraph,
        ]],
        ["What the monthly plans include", [
          cityIncludesParagraph,
          "You keep ownership of your domain. The domain is registered in your name. If you cancel, the site and hosting stay with The Sip; a full site export is $500 before month 6, $250 in months 6–11, or free after 12 months.",
          "If you already have a website, useful addresses can stay. When an address has to change, the scope includes a permanent redirect so existing links still reach you.",
        ]],
      ]}
    />
  );
}
