export const plans = [
  {
    title: "Essential",
    price: "$45",
    amount: "45.00",
    suffix: "/mo",
    eyebrow: "Queue in 2–3 business days",
    description: "Your website, built, hosted, and managed, with a clear way for customers to reach you.",
    note: "No setup fee. No long-term contract. Cancel anytime.",
    items: [
      "Website built, hosted, and managed",
      "Domain for the first year",
      "Google Business Profile setup",
      "Contact forms",
      "Change requests queued for 2–3 business days",
      "Site-down or broken-form fixes right away",
    ],
    href: "/services/website-design",
    featured: false,
    schemaDescription:
      "Website built, hosted, and managed, plus a domain for the first year, Google Business Profile setup, and contact forms. Change requests go into the queue and are handled in 2–3 business days. If the site is down or a form is broken, that is fixed immediately. No setup fee. No long-term contract. Cancel anytime.",
  },
  {
    title: "Dedicated",
    price: "$65",
    amount: "65.00",
    suffix: "/mo",
    eyebrow: "Recommended",
    description: "Everything in Essential, with a faster turnaround, monthly upkeep, and automations that keep small tasks moving.",
    note: "No setup fee. No long-term contract. Cancel anytime.",
    items: [
      "Everything in Essential",
      "24-hour turnaround on requests",
      "Monthly upkeep for speed and SEO",
      "Google listing updates",
      "Ongoing small-business automations",
    ],
    href: "/services/website-design",
    featured: true,
    schemaDescription:
      "Everything in Essential, plus a 24-hour turnaround on requests, proactive monthly upkeep for speed, SEO, and Google listing updates, and ongoing small-business automations. No setup fee. No long-term contract. Cancel anytime.",
  },
  {
    title: "Priority",
    price: "$85",
    amount: "85.00",
    suffix: "/mo",
    eyebrow: "Same-day, with Wes on call",
    description: "Everything in Dedicated, with direct access to Wes and same-day handling when a request cannot wait.",
    note: "No setup fee. No long-term contract. Cancel anytime.",
    items: [
      "Everything in Dedicated",
      "On-call access to Wes, 7 AM–9 PM CT",
      "True emergencies outside those hours",
      "Same-day priority handling",
    ],
    href: "/services/website-design",
    featured: false,
    schemaDescription:
      "Everything in Dedicated, plus direct on-call access to Wes from 7 AM to 9 PM CT and for true emergencies, and same-day priority handling for requests. No setup fee. No long-term contract. Cancel anytime.",
  },
];

export const positioning =
  "One flat monthly fee to have Wes handle all your online business tech: website, hosting, a domain for the first year, Google Business Profile, contact forms, booking and CRM links, and simple automations. No setup fee, no long-term contract, cancel anytime.";

export const planLine = "Essential is $45/mo, Dedicated is $65/mo, and Priority is $85/mo.";

export const covered =
  "The fee covers everything Sip builds, hosts, or connects for your business: the website, Google listing, forms, booking and CRM links, and automations. It does not cover office IT such as printers, Wi-Fi, or desktop hardware.";

export const separateQuotes =
  "Heavy custom software and full CRM migrations are separate quotes. Sip Office Starter is $499 setup plus $79/mo support. Sip Office Pro is $1,250 setup plus $149/mo support, built on Odoo, and Odoo’s own fees are separate.";

export const buyout =
  "Your domain is always registered in your name. If you cancel, the site and hosting stay with The Sip; you can buy a full site export for $500 before month 6, $250 in months 6–11, or free after 12 months.";

export const turnaround =
  "Request a change anytime. Essential handles it in 2–3 business days, Dedicated within 24 hours, and Priority the same day. If the site is down or a contact form is broken, that is fixed immediately on every plan.";

export const seoSplit =
  "Google Business Profile setup is included on Essential, Dedicated, and Priority. Proactive monthly upkeep for speed, SEO, and Google listing updates is included on Dedicated and Priority. A larger search or listing project beyond that upkeep is a custom quote. Rankings are not guaranteed.";

export const websiteCostAnswer = `${planLine} There is no setup fee, no long-term contract, and you can cancel anytime. Essential includes a custom website, hosting, a domain for the first year, Google Business Profile setup, and contact forms, with changes handled in 2–3 business days. Dedicated adds a 24-hour turnaround, proactive monthly upkeep for speed, SEO, and Google listing updates, and ongoing small-business automations. Priority adds direct on-call access to Wes from 7 AM to 9 PM CT, plus true emergencies, and same-day handling. If the site is down or a form is broken, that is fixed immediately on every plan. Your proposal confirms the page list, revisions, and content responsibilities.`;

export const cityHostingParagraph =
  "Hosting and a domain for the first year are included on every plan. Essential is $45/mo and handles change requests in 2–3 business days. Dedicated is $65/mo, with a 24-hour turnaround, monthly upkeep for speed, SEO, and your Google listing, and ongoing small-business automations. Priority is $85/mo and adds on-call access to Wes and same-day handling. If the site is down or a form is broken, that is fixed immediately. There is no setup fee and no long-term contract.";

export const cityIncludesParagraph =
  "Every plan covers the custom website: responsive layouts, service descriptions, service-area content, a contact form, click-to-call, Google Business Profile setup, and page titles and descriptions. Before launch we check navigation, the form, and how the agreed pages read on a smaller screen.";

export function cityTitle(city) {
  return `Web Design in ${city}, MS | From $45/mo | The Sip Web Studio`;
}

export function cityLead(city) {
  return `Give ${city} customers a clear view of your services and a straightforward way to reach you. Plans start at $45/mo, with no setup fee and no long-term contract.`;
}

export function cityWebsiteCost(city) {
  return `Plans for a ${city} small business website start at $45/mo, with no setup fee and no long-term contract, and you can cancel anytime. Essential ($45/mo) includes a custom website, hosting, a domain for the first year, Google Business Profile setup, and contact forms. Changes are handled in 2–3 business days. Dedicated ($65/mo) adds a 24-hour turnaround, monthly upkeep for speed, SEO, and your Google listing, and ongoing small-business automations. Priority ($85/mo) adds on-call access to Wes from 7 AM to 9 PM CT, plus true emergencies, and same-day handling. If the site is down or a form is broken, that is fixed immediately.`;
}

export function monthlyOffer(plan) {
  return {
    "@type": "Offer",
    name: `${plan.title} plan`,
    description: `${plan.schemaDescription} ${buyout}`,
    price: plan.amount,
    priceCurrency: "USD",
    url: "https://thesipwebstudio.com/#pricing",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: plan.amount,
      priceCurrency: "USD",
      unitText: "month",
      billingDuration: 1,
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
    },
  };
}

export const planOffers = plans.map(monthlyOffer);
