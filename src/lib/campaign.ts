export const FLOWER_PRICE_KES = 500;
export const CAMPAIGN_SHARE_PER_FLOWER_KES = 150;
export const FLOWERS_PER_GIRL = 4;
export const PILOT_FLOWER_TARGET = 200;
export const GIRL_TARGET = 50;
export const RECYCLED_MATERIAL_DISCOUNT = 0.15;

export function campaignContributionForFlowers(quantity: number) {
  return quantity * CAMPAIGN_SHARE_PER_FLOWER_KES;
}

export function girlsSupportedByFlowers(quantity: number) {
  return Math.floor(quantity / FLOWERS_PER_GIRL);
}

export function recycledMaterialPrice(price: number) {
  return Math.round(price * (1 - RECYCLED_MATERIAL_DISCOUNT));
}