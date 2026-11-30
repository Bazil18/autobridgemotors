import { describe, expect, it } from "vitest";
import { GENERAL_FINANCE_URL, vehicleFinanceUrl } from "./finance";

const yarisId = "f2a94fc0-b11f-4ed8-a0ac-f8f701c4e0f7";

describe("owner-supplied finance links", () => {
  it("uses Loanitt's general Irish car finance page", () => {
    expect(GENERAL_FINANCE_URL).toBe("https://loanitt.ie/car-finance-ireland/");
  });

  it("keeps the supplied 2022 Yaris link and its finance values", () => {
    const link = vehicleFinanceUrl({ id: yarisId, price_on_request: false });
    expect(link).not.toBeNull();
    if (!link) throw new Error("Yaris finance link missing");
    const url = new URL(link);
    expect(url.origin).toBe("https://www.donedeal.ie");
    expect(url.searchParams.get("adId")).toBe("42942684");
    expect(url.searchParams.get("model")).toBe("Yaris");
    expect(url.searchParams.get("year")).toBe("2022");
    expect(url.searchParams.get("price")).toBe("14999");
    expect(url.searchParams.get("mileage")).toBe("99234");
    const redirect = new URL(url.searchParams.get("redirectUrl") ?? "");
    expect(redirect.origin).toBe("https://my.loanitt.ie");
    expect(redirect.searchParams.get("pAmount")).toBe("14999");
  });

  it("excludes Price on Request cars even when a specific link exists", () => {
    expect(vehicleFinanceUrl({ id: yarisId, price_on_request: true })).toBeNull();
  });

  it("does not invent finance links for cars awaiting the owner's links", () => {
    expect(vehicleFinanceUrl({ id: "935aa9de-fae3-4f4b-9e8a-598db663f682", price_on_request: false })).toBeNull();
  });
});