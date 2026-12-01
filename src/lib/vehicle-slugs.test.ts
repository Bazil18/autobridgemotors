import { describe, expect, it } from "vitest";
import { VEHICLE_SLUG_REDIRECTS, makeSlug, uniqueVehicleSlug } from "./vehicle-slugs";

describe("vehicle web addresses", () => {
  it.each([
    ["Toyota", "Prius", 2023, "toyota-prius-2023"],
    ["Toyota", "Yaris", 2022, "toyota-yaris-2022"],
    ["Toyota", "Corolla", 2021, "toyota-corolla-2021"],
    ["Hyundai", "Tucson", 2022, "hyundai-tucson-2022"],
  ])("builds the proper address for %s %s %s", (make, model, year, expected) => {
    expect(makeSlug(make, model, year)).toBe(expected);
  });

  it("refreshes an address from the latest make, model and year", () => {
    expect(uniqueVehicleSlug("Toyota", "Prius", 2023, ["honda-vezel-2019"])).toBe(
      "toyota-prius-2023",
    );
  });

  it("keeps the year and adds a number when another car already uses the address", () => {
    expect(
      uniqueVehicleSlug("Toyota", "Yaris", 2022, [
        "toyota-yaris-2022",
        "toyota-yaris-2022-2",
      ]),
    ).toBe("toyota-yaris-2022-3");
  });

  it("redirects each old address to its corrected address", () => {
    expect(VEHICLE_SLUG_REDIRECTS).toEqual({
      "nissan-xtrail-2017": "toyota-yaris-2022",
      "honda-vezel-2019": "toyota-prius-2023",
      "mazda-axela-2018": "toyota-corolla-2021",
      "hyundai-tucson-2026": "hyundai-tucson-2022",
    });
  });
});
