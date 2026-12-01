export function makeSlug(make: string, model: string, year: number | string) {
  return `${make}-${model}-${year}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function uniqueVehicleSlug(
  make: string,
  model: string,
  year: number | string,
  takenSlugs: Iterable<string>,
) {
  const base = makeSlug(make, model, year) || "car";
  const taken = new Set(takenSlugs);
  if (!taken.has(base)) return base;

  let suffix = 2;
  while (taken.has(`${base}-${suffix}`)) suffix++;
  return `${base}-${suffix}`;
}

// Keep previously shared links working after correcting these four vehicle addresses.
export const VEHICLE_SLUG_REDIRECTS: Readonly<Record<string, string>> = {
  "nissan-xtrail-2017": "toyota-yaris-2022",
  "honda-vezel-2019": "toyota-prius-2023",
  "mazda-axela-2018": "toyota-corolla-2021",
  "hyundai-tucson-2026": "hyundai-tucson-2022",
};
