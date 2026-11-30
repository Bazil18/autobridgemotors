import type { Vehicle } from "./vehicles";

export const GENERAL_FINANCE_URL = "https://loanitt.ie/car-finance-ireland/";

// Owner-supplied links are bound to stable vehicle IDs, never model names or slugs.
const VEHICLE_FINANCE_LINKS: Readonly<Record<string, string>> = {
  "f2a94fc0-b11f-4ed8-a0ac-f8f701c4e0f7": "https://www.donedeal.ie/car-finance?dealerId=5164&dealerName=Autobridge+Motors+Ireland&adId=42942684&provider=loanitt&make=Toyota&model=Yaris&variant=YARIS+1.5+6+AA-MXPH10+HEV+5DR+A&mileage=99234&mileageType=Kilometers&year=2022&price=14999&sellerType=DEALER&minimumDepositValue=0&minimumDepositPercentage=0&motorCategory=Cars&pricingIndicator=below+average&section=Cars&location=Dublin&mainSection=Cars+%26+Motor&trustedDealer=false&redirectUrl=https%3A%2F%2Fmy.loanitt.ie%2Finit%2Fmotor%3FadId%3D42942684%26make%3DToyota%26model%3DYaris%26dealerId%3D5164%26dealerName%3DAutobridge%2BMotors%2BIreland%26year%3D2022%26pAmount%3D14999%26mileage%3D99234%26mileageType%3DKilometers%26utm_source%3DDoneDeal%26utm_medium%3DDoneDeal%26utm_campaign%3DDoneDeal%2BLoans%2BDealer%2BPage%26trigger%3Ddonedealloans%26purpose%3Dcar%26registration%3DQA5KHQDVCABRLEO7A4WIUH7C7LC3Q3VG5JJ2TP3F%26pricingIndicator%3Dbelow%2Baverage%26sellerType%3DDEALER%26section%3DCars%26location%3DDublin%26mainSection%3DCars%2B%2526%2BMotor%26trustedDealer%3Dfalse",
};

export function vehicleFinanceUrl(vehicle: Pick<Vehicle, "id" | "price_on_request">) {
  if (vehicle.price_on_request) return null;
  return VEHICLE_FINANCE_LINKS[vehicle.id] ?? null;
}