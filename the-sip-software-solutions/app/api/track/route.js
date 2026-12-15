import { getCloudflareContext } from "@opennextjs/cloudflare/cloudflare-context";
import { LEAD_EVENTS, LEAD_SOURCES, cleanPath, cleanUtm } from "../../leadAttribution.js";

export const dynamic = "force-dynamic";

function recordFromPayload(payload) {
  if (!payload || typeof payload !== "object") return null;
  if (!LEAD_EVENTS.includes(payload.event)) return null;
  const source = LEAD_SOURCES.includes(payload.source) ? payload.source : "other";
  return {
    event: payload.event,
    path: cleanPath(payload.path),
    landingPath: cleanPath(payload.landingPath),
    source,
    utm_source: cleanUtm(payload.utm_source),
    utm_medium: cleanUtm(payload.utm_medium),
    utm_campaign: cleanUtm(payload.utm_campaign),
    utm_content: cleanUtm(payload.utm_content),
    timestamp: Date.now(),
  };
}

function storeRecord(record) {
  try {
    const { env } = getCloudflareContext();
    const dataset = env?.SIP_LEADS;
    if (typeof dataset?.writeDataPoint === "function") {
      dataset.writeDataPoint({
        indexes: [record.event],
        blobs: [
          record.event,
          record.path,
          record.source,
          record.utm_source,
          record.utm_medium,
          record.utm_campaign,
          record.utm_content,
          record.landingPath,
        ],
        doubles: [record.timestamp],
      });
      return;
    }
  } catch {
    // The Analytics Engine binding exists on the Cloudflare Worker.
    // Local Next.js has no binding, so the same record is logged below.
  }
  console.log(JSON.stringify(record));
}

export async function POST(request) {
  try {
    const text = await request.text();
    if (text.length > 0 && text.length <= 2000) {
      const record = recordFromPayload(JSON.parse(text));
      if (record) storeRecord(record);
    }
  } catch {
    // Beacons are fire-and-forget. A bad body is dropped.
  }
  return new Response(null, { status: 204 });
}
