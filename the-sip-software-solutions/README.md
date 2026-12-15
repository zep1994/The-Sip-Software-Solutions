# 💻 The Sip Software Solutions

**Professional Web Design & Website Maintenance for Mississippi Businesses**

Websites that help Mississippi businesses generate more customers.

The Sip Software Solutions provides professional website design, website maintenance, local SEO, hosting, and ongoing support for businesses throughout Mississippi.

Our goal is simple: build websites that look professional, perform well, rank better in search, and turn visitors into customers.

---
cd C:\Users\matlo\Development\SipSoftwareSolutions\the-sip-software-solutions

Remove-Item -LiteralPath ".open-next" -Recurse -Force
npx @opennextjs/cloudflare build && npx @opennextjs/cloudflare deploy
## 🚀 What We Do

We build modern, responsive websites designed around the needs of local businesses.

### 🌐 Website Design
Custom websites designed to establish credibility and convert visitors into paying customers.

- Modern responsive layouts  
- Mobile-first design  
- Conversion-focused pages  
- Professional business branding  
- Clear calls-to-action  

### 🛠️ Website Maintenance
Keep your website secure, updated, and running smoothly.

- Security updates  
- Website updates  
- Backups  
- Performance monitoring  
- Ongoing support  

### 📍 Local SEO
Help local customers discover your business through Google and local search.

- Local search optimization  
- SEO-ready websites  
- Google visibility  
- Location-focused content  
- Search performance monitoring  

### ☁️ Hosting
Fast and secure hosting designed for business websites.

- Reliable hosting  
- Uptime monitoring  
- Automated backups  
- Performance optimization  
- Security-focused infrastructure  

---

## 📍 Serving Mississippi Businesses

We work with businesses throughout:

**Jackson · Ridgeland · Madison · Brandon · Flowood · Pearl · Clinton**  
and surrounding Mississippi communities.

> Helping Mississippi Businesses Grow Online.

---

## 🎨 Featured Projects

Our portfolio is focused on building websites that solve real business problems.

| Project | Focus |
|---------|-------|
| 🏠 **Contractor Website** | Generate calls and quote requests |
| 🍽️ **Restaurant Website** | Menu, gallery, and online inquiries |
| 📈 **Local Service Business** | Local SEO and search visibility |

---

## 👨‍💻 About The Sip Software Solutions

The Sip Software Solutions is a Mississippi-based web development service focused on helping local businesses build a stronger online presence.

We combine modern web design with practical business strategy to create websites that:

- Build trust  
- Attract customers  
- Improve online visibility  
- Generate leads  
- Represent businesses professionally  

### Why Work With Us?

- ✅ Local Support  
- ✅ Fast Websites  
- ✅ SEO Ready  
- ✅ Monthly Maintenance  
- ✅ Professional Design  
- ✅ Business-Focused Development  

---

## 💳 Website plan

One subscription replaces the old one-time packages and care tiers.

| Plan | Price | Includes |
|------|-------|----------|
| **Website plan** | **$85/month** | Custom website build · Hosting · Free domain for the first year · Up to 3 changes a month are included, then $75/hr · Basic Google and local SEO upkeep · Support. No setup fee. No contract, cancel anytime. Or prepay $850/year, which is 2 months free. |

Optional add-ons: Sip Office Starter is $499 setup plus $79/mo support, one place to track leads and customers. Sip Office Pro is $1,250 setup plus $149/mo support, with leads, invoicing, and scheduling together. Built on Odoo; you own your license, and Odoo's own fees are separate. Other CRM work, AI automation, and advanced local SEO are a custom quote.

---

## 🧰 Technology & Approach

Our websites are built with modern web development practices and designed with performance, usability, and conversion in mind.
Modern Design
↓
Responsive Development
↓
SEO Optimization
↓
Performance
↓
Customer Conversion
textThe current website implementation uses a modern component-based frontend structure with utility-first styling.

---

## 📱 Responsive by Design

Every website should look great wherever customers find it.
┌───────────────────────┐
│       DESKTOP         │
│                       │
│   Professional UI     │
│                       │
└───────────────────────┘
┌───────────────┐
│    MOBILE     │
│               │
│  Responsive   │
│    Design     │
└───────────────┘
text---

## ⭐ Our Mission

> Build websites that earn trust, attract customers, and help Mississippi businesses stand out online.

We believe a business website should be more than a digital business card.  
It should be a **24/7 sales and marketing tool** for your company.

---

## 📞 Let's Build Your Website

Ready to improve your online presence?

**The Sip Software Solutions** can help you build a professional website that works for your business.

👉 **[Schedule a Free Consultation](#)**

Let's discuss your business, your goals, and what your website needs to accomplish.

---

## 📄 Project Structure

A simplified structure for the current website:

```text
The-Sip-Software-Solutions/
│
├── app/
│   └── page.js
│
├── public/
│   └── images/
│       └── hero.jpg
│
├── README.md
└── package.json
The homepage is organized into:
textHero
 │
 ├── Services
 │
 ├── Portfolio
 │
 ├── About
 │
 ├── Testimonials
 │
 ├── Pricing
 │
 ├── Call To Action
 │
 └── Contact

📬 Contact
The Sip Software Solutions

📍 Mississippi
🌐 Web Design & Development

🔎 Local SEO

🛠️ Website Maintenance

☁️ Hosting & Support


🚀 Build Better. Look Professional. Grow Online.
The Sip Software Solutions

Websites built for Mississippi businesses.

---

## Lead tracking

First-party only. On the first page view in a browser tab, a small script stores the landing path, the referrer host, a source label, and any UTM parameters in `sessionStorage`. No cookie is set and no third-party account is called, so no cookie banner is required.

Source labels:

- `Google organic` — a Google host, and the referrer is not a Maps or Business Profile URL
- `Google maps/business profile` — Google Maps, a Business Profile URL, or a Google referrer that includes a Maps or profile signal
- `direct` — no referrer, or the visitor came from this site
- `other` — any other referrer host

The contact form adds those fields to the email draft. An organic visit that started on the Madison page looks like this:

```text
Source: Google organic, landed on /web-design-madison-ms
```

When the link was tagged, a second line is added, for example `UTM: source=outreach, medium=email, campaign=batch12`.

Tag outreach links before you send them:

```text
https://thesipwebstudio.com/?utm_source=outreach&utm_medium=email&utm_campaign=batch12
```

`utm_content` is optional. The same query string works on any page, such as `/web-design-madison-ms?utm_source=outreach&utm_medium=email&utm_campaign=batch12`.

Phone clicks, email clicks, Google listing clicks, and form submits are sent with `navigator.sendBeacon` to `POST /api/track`. Each event stores the event name, the page path, the source label, the four UTM values, the landing path, and a timestamp. It does not store IP addresses, names, email addresses, or message text.

The route writes those events to the Analytics Engine dataset `sip_leads` when a `SIP_LEADS` binding is present. That binding is not in `wrangler.jsonc`. The Cloudflare Workers Build failed while the binding was in the config, and the log is only on the Cloudflare dashboard, so events are logged with `console.log` as structured JSON for Workers Logs. Read them in the Worker’s logs for `the-sip-software-solutions`. A record looks like:

```json
{"event":"form_submit","path":"/contact","landingPath":"/web-design-madison-ms","source":"Google organic","utm_source":"outreach","utm_medium":"email","utm_campaign":"batch12","utm_content":"","timestamp":1797351321746}
```

To switch from Workers Logs to Analytics Engine, create a dataset named `sip_leads` in the Cloudflare dashboard, add this binding to `wrangler.jsonc`, and deploy yourself:

```jsonc
"analytics_engine_datasets": [
  {
    "binding": "SIP_LEADS",
    "dataset": "sip_leads"
  }
]
```

No other dashboard step is required for the current Workers Logs path.

After that binding is deployed, query the dataset with an API token that has Account Analytics Read:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/analytics_engine/sql" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --data "SELECT timestamp, blob1 AS event, blob2 AS path, blob3 AS source, blob4 AS utm_source, blob5 AS utm_medium, blob6 AS utm_campaign, blob7 AS utm_content, blob8 AS landing_path, double1 AS recorded_ms FROM sip_leads WHERE timestamp > NOW() - INTERVAL '30' DAY ORDER BY timestamp DESC LIMIT 100"
```

At higher volume Cloudflare samples writes. Use `_sample_interval` when you need a count:

```sql
SELECT blob1 AS event, SUM(_sample_interval) AS events
FROM sip_leads
WHERE timestamp > NOW() - INTERVAL '30' DAY
GROUP BY event
```
