import { PLANS } from "./plans";

const ADS_PURCHASE_SEND_TO = "AW-18058706051/2hYZCIiP7LsdEIP5h6ND";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const gtag = (...args: unknown[]): void => {
  if (typeof window.gtag === "function") window.gtag(...args);
};

const planItem = (plan: string, price: number, name?: string | null) => ({
  item_id: `subscription_${plan}`,
  item_name: name || PLANS.find((p) => p.id === plan)?.name || plan,
  item_category: "Subscription",
  price,
  quantity: 1,
});

export function trackSignUp(method: "email" | "google"): void {
  gtag("event", "sign_up", { method });
}

export function trackBeginCheckout(plan: string): void {
  const price = PLANS.find((p) => p.id === plan)?.price;
  if (price === undefined) return;
  gtag("event", "begin_checkout", {
    currency: "JPY",
    value: price,
    items: [planItem(plan, price)],
  });
}

export function trackPurchase(p: {
  transactionId: string;
  value: number;
  currency: string;
  plan: string;
  name?: string | null;
}): void {
  const currency = p.currency.toUpperCase();
  gtag("event", "purchase", {
    transaction_id: p.transactionId,
    value: p.value,
    currency,
    items: [planItem(p.plan, p.value, p.name)],
  });
  gtag("event", "conversion", {
    send_to: ADS_PURCHASE_SEND_TO,
    value: p.value,
    currency,
    transaction_id: p.transactionId,
  });
}
