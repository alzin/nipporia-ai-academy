import Stripe from 'stripe';

const THIS_APP = 'nipporia-ai-academy';

interface LabelledObject {
    metadata?: Stripe.Metadata | null;
    parent?: { subscription_details?: { metadata?: Stripe.Metadata | null } | null } | null;
}

export function belongsToAnotherApp(event: Stripe.Event): boolean {
    const { metadata, parent } = event.data.object as LabelledObject;
    const app = metadata?.app ?? parent?.subscription_details?.metadata?.app;
    return app !== undefined && app !== THIS_APP;
}
