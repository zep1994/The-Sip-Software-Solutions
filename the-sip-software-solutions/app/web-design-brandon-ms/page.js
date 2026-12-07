import CityLanding, { cityMetadata } from "../CityLanding";

const description = "Custom websites for Brandon, MS businesses near Crossgates and Castlewoods. $85/mo, no setup fee, no contract. Work with Wes.";
const faqs = [
  ["How much does a Brandon small business website cost?", "The website plan is $85/mo with no setup fee and no contract. It includes a custom website, hosting, a free domain for the first year, basic Google and local SEO upkeep, and support. Up to 3 changes a month are included, then $75/hr."],
  ["Do I need a Brandon storefront?", "No. A Brandon business can serve Crossgates, Castlewoods, and the wider Rankin County area without a public storefront. The site should say where you actually work."],
  ["Can the site mention Jackson and Flowood?", "Yes. Many Brandon customers also compare options in Jackson and along Lakeland Drive in Flowood. We name the communities you serve instead of copying one page for each city."],
  ["Does this include local SEO?", "Basic Google and local SEO upkeep is included in the $85/mo plan. Advanced local SEO and Google Business Profile growth are a custom quote."],
];

export const metadata = cityMetadata({
  path: "/web-design-brandon-ms",
  title: "Web Design in Brandon, MS | $85/mo | The Sip Web Studio",
  description,
});

export default function Brandon() {
  return (
    <CityLanding
      city="Brandon"
      path="/web-design-brandon-ms"
      title="Web Design in Brandon, MS | $85/mo | The Sip Web Studio"
      description={description}
      faqs={faqs}
      lead="Give Brandon customers a clear view of your services and a straightforward way to reach you. The website plan is $85/mo, with no setup fee and no contract."
      sections={[
        ["Explain where you work", [
          "Brandon sits on the Rankin County side of the Jackson metro, along I-20 and Highway 80. A visitor from Crossgates or Castlewoods needs to know what you do, whether you come to them, and how to ask for an estimate.",
          "We do not paste the same paragraph once for Brandon and again for Flowood or Jackson. The useful page names the jobs you take and the area you cover, then gives a direct way to get in touch.",
          "Home-service companies can show the neighborhoods they travel to. A shop near downtown Brandon can explain hours and what a customer should bring. The page list follows that work and is agreed before design begins.",
        ]],
        ["Plan the website before the build", [
          "You work directly with Wes at The Sip Web Studio, from the first conversation through launch. The written proposal sets the page list, who provides the words and photos, how many revisions are included, and what has to be finished before the site goes live.",
          "Design covers the layout, navigation, type, and the use of your real photographs. Development turns that plan into pages that work on a phone and on a larger screen. The contact form and click-to-call link are part of that build.",
          "Hosting, a free domain for the first year, basic local SEO upkeep, and support are included. Up to 3 changes a month are included, then $75/hr. There is no setup fee and no contract.",
        ]],
        ["What the website plan includes", [
          "The $85/mo plan covers the custom website: responsive layouts, service descriptions, service-area content, a contact form, click-to-call, and page titles and descriptions. Before launch we check navigation, the form, and how the agreed pages read on a smaller screen.",
          "You keep ownership of your domain. The domain is registered in your name. If you cancel, the site and hosting stay with The Sip; a full site export is $500 before month 6, $250 in months 6–11, or free after 12 months.",
          "If you already have a website, useful addresses can stay. When an address has to change, the scope includes a permanent redirect so people who already have the old page can still reach you.",
        ]],
      ]}
    />
  );
}
