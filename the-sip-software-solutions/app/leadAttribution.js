import { googleMapsUrl, googlePlaceId, googleProfileUrl, googleReviewUrl } from "./googleListing.js";

const STORAGE_KEY = "sip_lead";

export const LEAD_EVENTS = ["tel_click", "mailto_click", "google_listing_click", "form_submit"];
export const LEAD_SOURCES = ["Google organic", "Google maps/business profile", "direct", "other"];

const UTM_PATTERN = /^[A-Za-z0-9._~+-]{1,80}$/;
const PATH_PATTERN = /^\/[A-Za-z0-9/_-]{0,180}$/;
const HOST_PATTERN = /^[a-z0-9.-]{1,253}$/;

export function cleanUtm(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return UTM_PATTERN.test(trimmed) ? trimmed : "";
}

export function cleanPath(value) {
  if (typeof value !== "string") return "/";
  const path = value.split("?")[0].split("#")[0];
  if (path === "/") return "/";
  return PATH_PATTERN.test(path) ? path : "/";
}

function cleanHost(value) {
  if (typeof value !== "string") return "";
  const host = value.trim().toLowerCase();
  return HOST_PATTERN.test(host) ? host : "";
}

function isOwnSite(hostname, currentHost) {
  const host = hostname.toLowerCase();
  const current = (currentHost || "").toLowerCase();
  return host === "thesipwebstudio.com"
    || host === "www.thesipwebstudio.com"
    || (current && (host === current || host === `www.${current}` || `www.${host}` === current));
}

function isGoogleHostname(hostname) {
  const bare = hostname.toLowerCase().replace(/^www\./, "");
  if (bare === "google.com" || bare.endsWith(".google.com")) return true;
  return /(?:^|\.)google\.[a-z]{2,3}(?:\.[a-z]{2})?$/.test(bare);
}

function isGoogleMapsOrProfile(url) {
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  const path = url.pathname.toLowerCase();
  if (host.startsWith("maps.") || host.startsWith("business.google.") || host.startsWith("search.google.")) return true;
  if (path === "/maps" || path.startsWith("/maps/") || path.startsWith("/local/") || path.startsWith("/localservices")) return true;
  const params = url.searchParams;
  if (params.has("kgmid") || params.get("tbm") === "lcl") return true;
  return false;
}

export function classifyReferrer(referrer, currentHost = "") {
  if (!referrer) return "direct";
  let url;
  try {
    url = new URL(referrer);
  } catch {
    return "other";
  }
  const hostname = url.hostname.toLowerCase();
  if (!hostname || isOwnSite(hostname, currentHost)) return "direct";
  if (!isGoogleHostname(hostname)) return "other";
  return isGoogleMapsOrProfile(url) ? "Google maps/business profile" : "Google organic";
}

export function captureLeadContext() {
  if (typeof window === "undefined") return null;
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") return parsed;
    }
  } catch {
    // Private mode or a bad stored value: capture a fresh first view.
  }
  let referrerHost = "";
  if (document.referrer) {
    try {
      referrerHost = cleanHost(new URL(document.referrer).hostname);
    } catch {
      referrerHost = "";
    }
  }
  const params = new URLSearchParams(window.location.search);
  const context = {
    landingPath: cleanPath(window.location.pathname),
    referrerHost,
    source: classifyReferrer(document.referrer, window.location.hostname),
    utm_source: cleanUtm(params.get("utm_source")),
    utm_medium: cleanUtm(params.get("utm_medium")),
    utm_campaign: cleanUtm(params.get("utm_campaign")),
    utm_content: cleanUtm(params.get("utm_content")),
  };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(context));
  } catch {
    // Storage can be blocked. The inquiry still sends with whatever we return.
  }
  return context;
}

export function inquirySourceText(context) {
  const source = LEAD_SOURCES.includes(context?.source) ? context.source : "direct";
  const landingPath = cleanPath(context?.landingPath);
  const lines = [`Source: ${source}, landed on ${landingPath}`];
  if (source === "other" && context?.referrerHost) {
    const host = cleanHost(context.referrerHost);
    if (host) lines.push(`Referrer host: ${host}`);
  }
  const utm = [
    ["source", cleanUtm(context?.utm_source)],
    ["medium", cleanUtm(context?.utm_medium)],
    ["campaign", cleanUtm(context?.utm_campaign)],
    ["content", cleanUtm(context?.utm_content)],
  ].filter(([, value]) => value);
  if (utm.length) lines.push(`UTM: ${utm.map(([name, value]) => `${name}=${value}`).join(", ")}`);
  return lines.join("\n");
}

export function isGoogleListingHref(href) {
  if (!href) return false;
  if (href === googleMapsUrl || href === googleReviewUrl || href === googleProfileUrl) return true;
  return href.includes(googlePlaceId) || href.includes("kgmid=/g/11p1msdk22") || href.includes("kgmid=%2Fg%2F11p1msdk22");
}

export function trackEvent(event) {
  if (typeof navigator === "undefined" || typeof navigator.sendBeacon !== "function") return;
  if (!LEAD_EVENTS.includes(event)) return;
  const context = captureLeadContext() || {};
  const payload = {
    event,
    path: cleanPath(window.location.pathname),
    landingPath: cleanPath(context.landingPath),
    source: LEAD_SOURCES.includes(context.source) ? context.source : "direct",
    utm_source: cleanUtm(context.utm_source),
    utm_medium: cleanUtm(context.utm_medium),
    utm_campaign: cleanUtm(context.utm_campaign),
    utm_content: cleanUtm(context.utm_content),
  };
  const body = new Blob([JSON.stringify(payload)], { type: "application/json" });
  const queued = navigator.sendBeacon("/api/track", body);
  if (!queued) {
    fetch("/api/track", {
      method: "POST",
      body,
      keepalive: true,
      headers: { "content-type": "application/json" },
    }).catch(() => {});
  }
}
