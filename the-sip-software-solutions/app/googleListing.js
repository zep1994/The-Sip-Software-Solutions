export const googlePlaceId = "ChIJeR1JqQwzKIYR1H0FzdPcams";
export const googleProfileUrl = "https://www.google.com/search?kgmid=/g/11p1msdk22";
export const googleMapsUrl = `https://www.google.com/maps/place/?q=place_id:${googlePlaceId}`;
export const googleReviewUrl = `https://search.google.com/local/writereview?placeid=${googlePlaceId}`;
export const openingHoursSpecification = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "17:00",
  },
];

function clockLabel(value) {
  const [hourText, minute] = value.split(":");
  const hour = Number(hourText);
  const suffix = hour >= 12 ? "PM" : "AM";
  const twelve = hour % 12 || 12;
  return `${twelve}:${minute} ${suffix}`;
}

export function formatOpeningHours(spec = openingHoursSpecification) {
  const entry = spec[0];
  const days = entry.dayOfWeek;
  const span = days.length === 7 && days[0] === "Monday" && days[6] === "Sunday"
    ? "Monday–Sunday"
    : days.join(", ");
  return `${span}, ${clockLabel(entry.opens)}–${clockLabel(entry.closes)}`;
}
