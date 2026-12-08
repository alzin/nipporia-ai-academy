export const CAMPAIGN = {
  name: "クリスマスキャンペーン",
  percentOff: 50,
  endsAt: new Date("2026-12-25T23:59:59+09:00"),
  endLabel: "12月25日（金）",
};

export const isCampaignActive = (now: Date = new Date()): boolean => now <= CAMPAIGN.endsAt;

export const campaignPrice = (price: number): number =>
  Math.round((price * (100 - CAMPAIGN.percentOff)) / 100);
