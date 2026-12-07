import CityLanding, { cityMetadata } from "../CityLanding";

const description = "Custom websites for Madison, MS businesses near Old Canton Road. $85/mo, no setup fee, no contract. Work with Wes.";
const faqs = [
  ["How much does a Madison small business website cost?", "The website plan is $85/mo with no setup fee and no contract. It includes a custom website, hosting, a free domain for the first year, basic Google and local SEO upkeep, and support. Up to 3 changes a month are included, then $75/hr."],
  ["Do I need a Madison storefront?", "No. A Madison business can serve Annandale, Reunion, and households along Old Canton Road without listing a public shop. The site should say where you work."],
  ["Can the site cover Ridgeland and Jackson?", "Yes. Madison customers often also look in Ridgeland, just south, and in Jackson. We describe that real service area instead of publishing the same page three times."],
  ["Does this include local SEO?", "Basic Google and local SEO upkeep is included in the $85/mo plan. Advanced local SEO and Google Business Profile growth are a custom quote."],
];

export const metadata = cityMetadata({
  path: "/web-design-madison-ms",
  title: "Web Design in Madison, MS | $85/mo | The Sip Web Studio",
  description,
});

export default function Madison() {
  return (
    <CityLanding
      city="Madison"
      path="/web-design-madison-ms"
      title="Web Design in Madison, MS | $85/mo | The Sip Web Studio"
      description={description}
      faqs={faqs}
      lead="Give Madison customers a clear view of your services and a straightforward way to reach you. The website plan is $85/mo, with no setup fee and no contract."
      sections={[
        ["Explain where you work", [
          "Madison is the Madison County community north of Ridgeland, reached by I-55 and Old Canton Road. Households in Annandale and Reunion, and businesses along that road, need a plain explanation of what you offer and how to get in touch.",
          "We do not copy one page for Madison and another identical page for Ridgeland or Jackson. The useful page names the services and the area you cover.",
          "A home-service company can show the neighborhoods it travels to. A professional office can explain the consultation and who it is for. The page list is agreed before design begins.",
        ]],
        ["Plan the website before the build", [
          "You work directly with Wes at The Sip Web Studio, from the first conversation through launch. The written proposal sets the page list, who provides the words and photos, how many revisions are included, and what has to be finished before the site goes live.",
          "Design covers the layout, navigation, type, and the use of your real photographs. Development turns that plan into pages that work on a phone and on a larger screen. The contact form and click-to-call link are reviewed before launch.",
          "Hosting, a free domain for the first year, basic local SEO upkeep, and support are included. Up to 3 changes a month are included, then $75/hr. There is no setup fee and no contract.",
        ]],
        ["What the website plan includes", [
          "The $85/mo plan covers the custom website: responsive layouts, service descriptions, service-area content, a contact form, click-to-call, and page titles and descriptions. Before launch we check navigation, the form, and how the agreed pages read on a smaller screen.",
          "You keep ownership of your domain. The domain is registered in your name. If you cancel, the site and hosting stay with The Sip; a full site export is $500 before month 6, $250 in months 6–11, or free after 12 months.",
          "If you already have a website, useful addresses can stay. When an address has to change, the scope includes a permanent redirect so existing links still reach you.",
        ]],
      ]}
    />
  );
}
