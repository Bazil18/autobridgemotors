import { describe, expect, it } from "vitest";
import { GENERAL_FINANCE_URL, normaliseFinanceUrl, vehicleFinanceUrl } from "./finance";

const yarisId = "f2a94fc0-b11f-4ed8-a0ac-f8f701c4e0f7";
const priusId = "e9577136-8da8-4d8c-b0b2-0506285d248c";
const corollaId = "a317e961-30d9-4ad9-80a7-76b142df284a";
const tucsonId = "3bae1ac4-bb5c-462f-88fd-c1875a1dad91";
const aquaId = "b0e6186f-2879-47d6-88ba-f06000da7121";

function financeLink(id: string) {
  const link = vehicleFinanceUrl({ id, price_on_request: false });
  if (!link) throw new Error(`finance link missing for ${id}`);
  return new URL(link);
}

describe("owner-supplied finance links", () => {
  it("uses Loanitt's general Irish car finance page", () => {
    expect(GENERAL_FINANCE_URL).toBe("https://loanitt.ie/car-finance-ireland/");
  });

  it("keeps the supplied 2022 Yaris link and its finance values", () => {
    const url = financeLink(yarisId);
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

  it("keeps the supplied 2023 Prius link and its finance values", () => {
    const url = financeLink(priusId);
    expect(url.searchParams.get("adId")).toBe("42943065");
    expect(url.searchParams.get("make")).toBe("Toyota");
    expect(url.searchParams.get("model")).toBe("Prius");
    expect(url.searchParams.get("year")).toBe("2023");
    expect(url.searchParams.get("price")).toBe("23999");
    expect(url.searchParams.get("mileage")).toBe("45531");
    const redirect = new URL(url.searchParams.get("redirectUrl") ?? "");
    expect(redirect.searchParams.get("pAmount")).toBe("23999");
  });

  it("keeps the supplied 2021 Corolla link and its finance values", () => {
    const url = financeLink(corollaId);
    expect(url.searchParams.get("adId")).toBe("42942527");
    expect(url.searchParams.get("make")).toBe("Toyota");
    expect(url.searchParams.get("model")).toBe("Corolla");
    expect(url.searchParams.get("year")).toBe("2021");
    expect(url.searchParams.get("price")).toBe("18400");
    expect(url.searchParams.get("mileage")).toBe("73345");
    const redirect = new URL(url.searchParams.get("redirectUrl") ?? "");
    expect(redirect.searchParams.get("pAmount")).toBe("18400");
  });

  it("keeps the supplied 2022 Tucson link and its finance values", () => {
    const url = financeLink(tucsonId);
    expect(url.searchParams.get("adId")).toBe("42952259");
    expect(url.searchParams.get("make")).toBe("Hyundai");
    expect(url.searchParams.get("model")).toBe("Tucson");
    expect(url.searchParams.get("year")).toBe("2022");
    expect(url.searchParams.get("price")).toBe("22450");
    expect(url.searchParams.get("mileage")).toBe("154401");
    const redirect = new URL(url.searchParams.get("redirectUrl") ?? "");
    expect(redirect.searchParams.get("pAmount")).toBe("22450");
  });

  it("keeps the supplied 2019 Aqua link and its finance values", () => {
    const url = financeLink(aquaId);
    expect(url.searchParams.get("adId")).toBe("42942849");
    expect(url.searchParams.get("make")).toBe("Toyota");
    expect(url.searchParams.get("model")).toBe("Aqua");
    expect(url.searchParams.get("year")).toBe("2019");
    expect(url.searchParams.get("price")).toBe("11999");
    expect(url.searchParams.get("mileage")).toBe("89117");
    const redirect = new URL(url.searchParams.get("redirectUrl") ?? "");
    expect(redirect.searchParams.get("pAmount")).toBe("11999");
  });

  it("excludes Price on Request cars even when a specific link exists", () => {
    for (const id of [yarisId, priusId, corollaId, tucsonId, aquaId]) {
      expect(vehicleFinanceUrl({ id, price_on_request: true })).toBeNull();
    }
  });

  it("does not invent finance links for cars awaiting the owner's links", () => {
    expect(vehicleFinanceUrl({ id: "935aa9de-fae3-4f4b-9e8a-598db663f682", price_on_request: false })).toBeNull();
    expect(vehicleFinanceUrl({ id: "b28b301a-0fc7-4614-93ad-94f5fabbf570", price_on_request: false })).toBeNull();
  });

  it("uses a secure link entered by staff for any car", () => {
    const link = "https://loanitt.ie/car-finance-ireland/";
    expect(vehicleFinanceUrl({ id: "new-car", price_on_request: false, finance_url: link })).toBe(link);
  });

  it("lets staff remove an existing car's finance button", () => {
    expect(vehicleFinanceUrl({ id: yarisId, price_on_request: false, finance_url: null })).toBeNull();
    expect(vehicleFinanceUrl({ id: yarisId, price_on_request: false, finance_url: "  " })).toBeNull();
  });

  it("never shows a staff-entered link on a Price on Request car", () => {
    expect(
      vehicleFinanceUrl({
        id: "new-car",
        price_on_request: true,
        finance_url: "https://loanitt.ie/car-finance-ireland/",
      }),
    ).toBeNull();
  });

  it("accepts only valid secure finance links", () => {
    expect(normaliseFinanceUrl(" https://loanitt.ie/car-finance-ireland/ ")).toBe(
      "https://loanitt.ie/car-finance-ireland/",
    );
    expect(normaliseFinanceUrl("http://loanitt.ie/car-finance-ireland/")).toBeNull();
    expect(normaliseFinanceUrl("javascript:alert(1)")).toBeNull();
    expect(normaliseFinanceUrl("not a link")).toBeNull();
    expect(normaliseFinanceUrl("")).toBeNull();
  });
});
