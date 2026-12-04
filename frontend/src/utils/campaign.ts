// frontend/src/utils/campaign.ts
// Christmas campaign: 50% off the FIRST payment of either plan (first month / first year).
// The backend applies the Stripe coupon in STRIPE_CAMPAIGN_COUPON_ID (xmas2026_50off), whose
// redeem_by is the same moment as endsAt below. Keep the two in step.

export const CAMPAIGN = {
  name: "クリスマスキャンペーン",
  percentOff: 50,
  endsAt: new Date("2026-12-25T23:59:59+09:00"),
  /** Shown to visitors */
  endLabel: "12月25日（金）",
};

export const isCampaignActive = (now: Date = new Date()): boolean => now <= CAMPAIGN.endsAt;

/** The first payment during the campaign (Stripe rounds JPY the same way for these prices). */
export const campaignPrice = (price: number): number =>
  Math.round((price * (100 - CAMPAIGN.percentOff)) / 100);
