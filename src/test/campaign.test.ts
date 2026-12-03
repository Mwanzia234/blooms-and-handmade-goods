import { describe, expect, it } from "vitest";
import {
  CAMPAIGN_SHARE_PER_FLOWER_KES,
  FLOWER_PRICE_KES,
  campaignContributionForFlowers,
  girlsSupportedByFlowers,
  recycledMaterialPrice,
} from "@/lib/campaign";

describe("Girl Power campaign amounts", () => {
  it("sets the campaign flower price to KSh 500", () => {
    expect(FLOWER_PRICE_KES).toBe(500);
  });

  it("allocates KSh 150 of each KSh 500 flower to the campaign", () => {
    expect(CAMPAIGN_SHARE_PER_FLOWER_KES).toBe(150);
    expect(campaignContributionForFlowers(1)).toBe(150);
  });

  it("counts four flowers as support for one girl", () => {
    expect(girlsSupportedByFlowers(4)).toBe(1);
  });

  it("applies the 15% recycled-material discount", () => {
    expect(recycledMaterialPrice(1000)).toBe(850);
  });
});