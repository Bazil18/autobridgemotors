import type { Vehicle } from "./vehicles";

export const GENERAL_FINANCE_URL = "https://loanitt.ie/car-finance-ireland/";

// Owner-supplied links are bound to stable vehicle IDs, never model names or slugs.
const VEHICLE_FINANCE_LINKS: Readonly<Record<string, string>> = {
  "f2a94fc0-b11f-4ed8-a0ac-f8f701c4e0f7": "https://www.donedeal.ie/car-finance?dealerId=5164&dealerName=Autobridge+Motors+Ireland&adId=42942684&provider=loanitt&make=Toyota&model=Yaris&variant=YARIS+1.5+6+AA-MXPH10+HEV+5DR+A&mileage=99234&mileageType=Kilometers&year=2022&price=14999&sellerType=DEALER&minimumDepositValue=0&minimumDepositPercentage=0&motorCategory=Cars&pricingIndicator=below+average&section=Cars&location=Dublin&mainSection=Cars+%26+Motor&trustedDealer=false&redirectUrl=https%3A%2F%2Fmy.loanitt.ie%2Finit%2Fmotor%3FadId%3D42942684%26make%3DToyota%26model%3DYaris%26dealerId%3D5164%26dealerName%3DAutobridge%2BMotors%2BIreland%26year%3D2022%26pAmount%3D14999%26mileage%3D99234%26mileageType%3DKilometers%26utm_source%3DDoneDeal%26utm_medium%3DDoneDeal%26utm_campaign%3DDoneDeal%2BLoans%2BDealer%2BPage%26trigger%3Ddonedealloans%26purpose%3Dcar%26registration%3DQA5KHQDVCABRLEO7A4WIUH7C7LC3Q3VG5JJ2TP3F%26pricingIndicator%3Dbelow%2Baverage%26sellerType%3DDEALER%26section%3DCars%26location%3DDublin%26mainSection%3DCars%2B%2526%2BMotor%26trustedDealer%3Dfalse",
  "e9577136-8da8-4d8c-b0b2-0506285d248c": "https://www.donedeal.ie/car-finance?dealerId=5164&dealerName=Autobridge+Motors+Ireland&adId=42943065&provider=loanitt&make=Toyota&model=Prius&variant=PRIUS+1.8+6+AA-ZVW60+HEV+5DR+AU&mileage=45531&mileageType=Kilometers&year=2023&price=23999&sellerType=DEALER&minimumDepositValue=0&minimumDepositPercentage=0&motorCategory=Cars&pricingIndicator=below+average&section=Cars&location=Dublin&mainSection=Cars+%26+Motor&trustedDealer=false&redirectUrl=https%3A%2F%2Fmy.loanitt.ie%2Finit%2Fmotor%3FadId%3D42943065%26make%3DToyota%26model%3DPrius%26dealerId%3D5164%26dealerName%3DAutobridge%2BMotors%2BIreland%26year%3D2023%26pAmount%3D23999%26mileage%3D45531%26mileageType%3DKilometers%26utm_source%3DDoneDeal%26utm_medium%3DDoneDeal%26utm_campaign%3DDoneDeal%2BLoans%2BDealer%2BPage%26trigger%3Ddonedealloans%26purpose%3Dcar%26registration%3DQA52BQDVDAAB5FUBS32FAMEVJAOVFP7WOOXEACJL%26pricingIndicator%3Dbelow%2Baverage%26sellerType%3DDEALER%26section%3DCars%26location%3DDublin%26mainSection%3DCars%2B%2526%2BMotor%26trustedDealer%3Dfalse",
  "a317e961-30d9-4ad9-80a7-76b142df284a": "https://www.donedeal.ie/car-finance?dealerId=5164&dealerName=Autobridge+Motors+Ireland&adId=42942527&provider=loanitt&make=Toyota&model=Corolla&variant=COROLLA+6AA-ZWE211&mileage=73345&mileageType=Kilometers&year=2021&price=18400&sellerType=DEALER&minimumDepositValue=0&minimumDepositPercentage=0&motorCategory=Cars&pricingIndicator=below+average&section=Cars&location=Dublin&mainSection=Cars+%26+Motor&trustedDealer=false&redirectUrl=https%3A%2F%2Fmy.loanitt.ie%2Finit%2Fmotor%3FadId%3D42942527%26make%3DToyota%26model%3DCorolla%26dealerId%3D5164%26dealerName%3DAutobridge%2BMotors%2BIreland%26year%3D2021%26pAmount%3D18400%26mileage%3D73345%26mileageType%3DKilometers%26utm_source%3DDoneDeal%26utm_medium%3DDoneDeal%26utm_campaign%3DDoneDeal%2BLoans%2BDealer%2BPage%26trigger%3Ddonedealloans%26purpose%3Dcar%26registration%3DQA42HQDSDMBBFF6PJD4H2KQF3K3GQRQ4YRHG6A2N%26pricingIndicator%3Dbelow%2Baverage%26sellerType%3DDEALER%26section%3DCars%26location%3DDublin%26mainSection%3DCars%2B%2526%2BMotor%26trustedDealer%3Dfalse",
  "3bae1ac4-bb5c-462f-88fd-c1875a1dad91": "https://www.donedeal.ie/car-finance?dealerId=5164&dealerName=Autobridge+Motors+Ireland&adId=42952259&provider=loanitt&make=Hyundai&model=Tucson&variant=TUCSON+1.6+T-GDI+N+LINE+265BHP++5&mileage=154401&mileageType=Kilometers&year=2022&price=22450&sellerType=DEALER&minimumDepositValue=0&minimumDepositPercentage=0&motorCategory=Cars&pricingIndicator=below+average&section=Cars&location=Dublin&mainSection=Cars+%26+Motor&trustedDealer=false&redirectUrl=https%3A%2F%2Fmy.loanitt.ie%2Finit%2Fmotor%3FadId%3D42952259%26make%3DHyundai%26model%3DTucson%26dealerId%3D5164%26dealerName%3DAutobridge%2BMotors%2BIreland%26year%3D2022%26pAmount%3D22450%26mileage%3D154401%26mileageType%3DKilometers%26utm_source%3DDoneDeal%26utm_medium%3DDoneDeal%26utm_campaign%3DDoneDeal%2BLoans%2BDealer%2BPage%26trigger%3Ddonedealloans%26purpose%3Dcar%26registration%3DQA5KBQDUDYCBNEIQKEH4PWIXPDIFGR7KPZMBXNWW%26pricingIndicator%3Dbelow%2Baverage%26sellerType%3DDEALER%26section%3DCars%26location%3DDublin%26mainSection%3DCars%2B%2526%2BMotor%26trustedDealer%3Dfalse",
  "b0e6186f-2879-47d6-88ba-f06000da7121": "https://www.donedeal.ie/car-finance?dealerId=5164&dealerName=Autobridge+Motors+Ireland&adId=42942849&provider=loanitt&make=Toyota&model=Aqua&variant=AQUA+DAA-NHP10&mileage=89117&mileageType=Kilometers&year=2019&price=11999&sellerType=DEALER&minimumDepositValue=0&minimumDepositPercentage=0&motorCategory=Cars&section=Cars&location=Dublin&mainSection=Cars+%26+Motor&trustedDealer=false&redirectUrl=https%3A%2F%2Fmy.loanitt.ie%2Finit%2Fmotor%3FadId%3D42942849%26make%3DToyota%26model%3DAqua%26dealerId%3D5164%26dealerName%3DAutobridge%2BMotors%2BIreland%26year%3D2019%26pAmount%3D11999%26mileage%3D89117%26mileageType%3DKilometers%26utm_source%3DDoneDeal%26utm_medium%3DDoneDeal%26utm_campaign%3DDoneDeal%2BLoans%2BDealer%2BPage%26trigger%3Ddonedealloans%26purpose%3Dcar%26registration%3DQMY2HQDTD4ARFEEZHMCNY7QG7M3GJRAKO2NNFRIU%26sellerType%3DDEALER%26section%3DCars%26location%3DDublin%26mainSection%3DCars%2B%2526%2BMotor%26trustedDealer%3Dfalse",
};

export function normaliseFinanceUrl(value: string | null | undefined) {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function vehicleFinanceUrl(
  vehicle: Pick<Vehicle, "id" | "price_on_request"> & { finance_url?: string | null },
) {
  if (vehicle.price_on_request) return null;

  // Undefined keeps the original owner-supplied fallback for older callers;
  // an explicit null from the stock manager means the button is switched off.
  const candidate =
    vehicle.finance_url === undefined ? VEHICLE_FINANCE_LINKS[vehicle.id] : vehicle.finance_url;
  return normaliseFinanceUrl(candidate);
}
