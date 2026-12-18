import CityLanding, { cityMetadata } from "../CityLanding";
import { cityHostingParagraph, cityIncludesParagraph, cityLead, cityTitle, cityWebsiteCost, seoSplit } from "../plans";

const description = "Custom websites for Brandon, MS businesses near Crossgates and Castlewoods. Plans from $45/mo, no setup fee, cancel anytime. Work with Wes.";
const faqs = [
  ["How much does a Brandon small business website cost?", cityWebsiteCost("Brandon")],
  ["Do I need a Brandon storefront?", "No. A Brandon business can serve Crossgates, Castlewoods, and the wider Rankin County area without a public storefront. The site should say where you actually work."],
  ["Can the site mention Jackson and Flowood?", "Yes. Many Brandon customers also compare options in Jackson and along Lakeland Drive in Flowood. We name the communities you serve instead of copying one page for each city."],
  ["Does this include local SEO?", seoSplit],
];

export const metadata = cityMetadata({
  path: "/web-design-brandon-ms",
  title: cityTitle("Brandon"),
  description,
});

export default function Brandon() {
  return (
    <CityLanding
      city="Brandon"
      path="/web-design-brandon-ms"
      title={cityTitle("Brandon")}
      description={description}
      faqs={faqs}
      lead={cityLead("Brandon")}
      sections={[
        ["Explain where you work", [
          "Brandon sits on the Rankin County side of the Jackson metro, along I-20 and Highway 80. A visitor from Crossgates or Castlewoods needs to know what you do, whether you come to them, and how to ask for an estimate.",
          "We do not paste the same paragraph once for Brandon and again for Flowood or Jackson. The useful page names the jobs you take and the area you cover, then gives a direct way to get in touch.",
          "Home-service companies can show the neighborhoods they travel to. A shop near downtown Brandon can explain hours and what a customer should bring. The page list follows that work and is agreed before design begins.",
        ]],
        ["Plan the website before the build", [
          "You work directly with Wes at The Sip Web Studio, from the first conversation through launch. The written proposal sets the page list, who provides the words and photos, how many revisions are included, and what has to be finished before the site goes live.",
          "Design covers the layout, navigation, type, and the use of your real photographs. Development turns that plan into pages that work on a phone and on a larger screen. The contact form and click-to-call link are part of that build.",
          cityHostingParagraph,
        ]],
        ["What the monthly plans include", [
          cityIncludesParagraph,
          "You keep ownership of your domain. The domain is registered in your name. If you cancel, the site and hosting stay with The Sip; a full site export is $500 before month 6, $250 in months 6–11, or free after 12 months.",
          "If you already have a website, useful addresses can stay. When an address has to change, the scope includes a permanent redirect so people who already have the old page can still reach you.",
        ]],
      ]}
    />
  );
}
