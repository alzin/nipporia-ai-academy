import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { ISubscriptionRepository } from '../../../domain/repositories/ISubscriptionRepository';
import { Subscription, SubscriptionPlan, SubscriptionStatus } from '../../../domain/entities/Subscription';
import { PaymentService } from '../../../infrastructure/services/PaymentService';
import Stripe from 'stripe';
import { ENV_CONFIG } from '../../../infrastructure/config/env.config';

export interface HandleSubscriptionWebhookDTO {
    event: Stripe.Event;
}

export class HandleSubscriptionWebhookUseCase {
    constructor(
        private subscriptionRepository: ISubscriptionRepository,
        private userRepository: IUserRepository,
        private paymentService: PaymentService
    ) { }

    async execute(dto: HandleSubscriptionWebhookDTO): Promise<void> {
        const { event } = dto;

        switch (event.type) {
            case 'checkout.session.completed':
                await this.handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
                break;

            case 'customer.subscription.created':
                await this.handleSubscriptionCreated(event.data.object as Stripe.Subscription);
                break;

            case 'customer.subscription.updated':
                await this.handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
                break;

            case 'customer.subscription.deleted':
                await this.handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
                break;

            case 'invoice.payment_succeeded':
                await this.handleInvoicePaymentSucceeded(event.data.object as Stripe.Invoice);
                break;

            case 'invoice.payment_failed':
                await this.handleInvoicePaymentFailed(event.data.object as Stripe.Invoice);
                break;

            case 'customer.subscription.trial_will_end':
                await this.handleTrialWillEnd(event.data.object as Stripe.Subscription);
                break;

            default:
                console.log(`Unhandled subscription event type: ${event.type}`);
        }
    }

    private async handleCheckoutSessionCompleted(session: Stripe.Checkout.Session): Promise<void> {
        const userId = session.metadata?.userId;
        const email = session.customer_email || session.metadata?.email;
        const isUpgrade = session.metadata?.isUpgrade === 'true';
        const previousSubscriptionId = session.metadata?.previousSubscriptionId;
        const planType = session.metadata?.planType || 'unknown';

        if (!userId || !email) {
            console.error('❌ Missing userId or email in session metadata');
            return;
        }

        const user = await this.userRepository.findById(userId);
        if (!user) {
            console.error('❌ User not found:', userId);
            return;
        }

        const wasInFreeTrial = user.trialStartDate !== null && user.trialEndDate !== null;

        if (wasInFreeTrial && !user.trialConvertedToPaid) {
            user.trialConvertedToPaid = true;
            user.updatedAt = new Date();
            await this.userRepository.update(user);
            console.log(`📊 Trial converted to paid for user ${userId}, plan: ${planType}`);
        }

        if (isUpgrade && previousSubscriptionId) {
            console.log(`📍 Processing upgrade: canceling previous subscription ${previousSubscriptionId}`);
            try {
                await this.paymentService.cancelSubscriptionImmediately(previousSubscriptionId);
                console.log(`✅ Successfully canceled previous subscription`);
            } catch (error: any) {
                console.error(`⚠️ Failed to cancel previous subscription: ${error.message}`);
            }
        }

    }

    private async handleSubscriptionCreated(stripeSubscription: Stripe.Subscription): Promise<void> {

        const email = await this.getEmailFromCustomer(stripeSubscription.customer as string);
        if (!email) {
            console.error('❌ Missing email in subscription metadata');
            return;
        }

        const user = await this.userRepository.findByEmail(email);
        const userId = user?.id;

        if (!userId) {
            console.error('❌ Missing userId in subscription metadata');
            return;
        }

        const existingSubscription = await this.subscriptionRepository.findByUserId(userId);

        const plan = this.extractPlanFromSubscription(stripeSubscription);
        const status = this.mapStripeStatusToSubscriptionStatus(stripeSubscription.status);

        if (existingSubscription) {

            existingSubscription.email = email;
            existingSubscription.stripeCustomerId = stripeSubscription.customer as string;
            existingSubscription.stripeSubscriptionId = stripeSubscription.id;
            existingSubscription.subscriptionPlan = plan;
            existingSubscription.status = status;
            existingSubscription.currentPeriodStart = new Date(stripeSubscription.items.data[0].current_period_start * 1000);
            existingSubscription.currentPeriodEnd = new Date(stripeSubscription.items.data[0].current_period_end * 1000);
            existingSubscription.updatedAt = new Date();

            await this.subscriptionRepository.update(existingSubscription);
        } else {
            const subscription = new Subscription(
                this.generateSubscriptionId(),
                userId,
                email,
                stripeSubscription.customer as string,
                stripeSubscription.id,
                undefined,
                plan,
                status,
                new Date(stripeSubscription.items.data[0].current_period_start * 1000),
                new Date(stripeSubscription.items.data[0].current_period_end * 1000),
                new Date(),
                new Date()
            );

            await this.subscriptionRepository.create(subscription);
        }
    }

    private async getEmailFromCustomer(customerId: string): Promise<string | null> {
        try {
            const customer = await this.paymentService.retrieveCustomer(customerId);
            return customer?.email || null;
        } catch (error) {
            console.error('Error retrieving customer:', error);
            return null;
        }
    }

    private async handleSubscriptionUpdated(stripeSubscription: Stripe.Subscription): Promise<void> {

        const subscription = await this.subscriptionRepository.findByStripeSubscriptionId(stripeSubscription.id);
        if (!subscription) {
            console.error('❌ Subscription not found:', stripeSubscription.id);
            await this.handleSubscriptionCreated(stripeSubscription);
            return;
        }

        const newPlan = this.extractPlanFromSubscription(stripeSubscription);
        const newStatus = this.mapStripeStatusToSubscriptionStatus(stripeSubscription.status);

        if (newPlan !== subscription.subscriptionPlan) {
            console.log(
                `📍 Plan change detected: ${subscription.subscriptionPlan} → ${newPlan}`
            );
        }

        if (subscription.status === 'trialing' && newStatus === 'active') {
            console.log(`📍 Trial ended, subscription is now active`);
        }

        subscription.status = newStatus;
        subscription.subscriptionPlan = newPlan;
        subscription.currentPeriodStart = new Date(
            stripeSubscription.items.data[0].current_period_start * 1000
        );
        subscription.currentPeriodEnd = new Date(
            stripeSubscription.items.data[0].current_period_end * 1000
        );
        subscription.updatedAt = new Date();

        await this.subscriptionRepository.update(subscription);
        console.log(`✅ Subscription updated in database`);
    }

    private async handleSubscriptionDeleted(stripeSubscription: Stripe.Subscription): Promise<void> {

        const subscription = await this.subscriptionRepository.findByStripeSubscriptionId(stripeSubscription.id);
        if (!subscription) {
            console.error('❌ Subscription not found:', stripeSubscription.id);
            return;
        }

        subscription.status = 'canceled';
        subscription.updatedAt = new Date();

        await this.subscriptionRepository.update(subscription);
    }

    private async handleInvoicePaymentSucceeded(invoice: any): Promise<void> {

        if (!invoice.subscription) {
            console.log('Invoice is not for a subscription, skipping...');
            return;
        }

        const subscription = await this.subscriptionRepository.findByStripeSubscriptionId(invoice.subscription as string);
        if (!subscription) {
            console.error('❌ Subscription not found for invoice:', invoice.subscription);
            return;
        }

        if (!subscription.stripePaymentIntentId && invoice.payment_intent) {
            subscription.stripePaymentIntentId = invoice.payment_intent as string;
            subscription.updatedAt = new Date();
            await this.subscriptionRepository.update(subscription);
        }

    }

    private async handleInvoicePaymentFailed(invoice: any): Promise<void> {

        if (!invoice.subscription) {
            return;
        }

        const subscription = await this.subscriptionRepository.findByStripeSubscriptionId(invoice.subscription as string);
        if (!subscription) {
            console.error('❌ Subscription not found for invoice:', invoice.subscription);
            return;
        }

        subscription.status = 'past_due';
        subscription.updatedAt = new Date();
        await this.subscriptionRepository.update(subscription);


    }

    private async handleTrialWillEnd(stripeSubscription: Stripe.Subscription): Promise<void> {

        const subscription = await this.subscriptionRepository.findByStripeSubscriptionId(stripeSubscription.id);
        if (!subscription) {
            console.error('❌ Subscription not found:', stripeSubscription.id);
            return;
        }

    }

    private extractPlanFromSubscription(stripeSubscription: Stripe.Subscription): SubscriptionPlan {
        const priceId = stripeSubscription.items.data[0]?.price.id;
        const interval = stripeSubscription.items.data[0]?.price.recurring?.interval;

        if (priceId && priceId === ENV_CONFIG.STRIPE_MONTHLY_PRICE_ID) {
            return 'monthly';
        }
        if (priceId && priceId === ENV_CONFIG.STRIPE_YEARLY_PRICE_ID) {
            return 'yearly';
        }

        if (interval === 'month') {
            return 'monthly';
        } else if (interval === 'year') {
            return 'yearly';
        }

        console.warn(`Unable to determine plan for price ID: ${priceId}`);
        return 'monthly';
    }

    private mapStripeStatusToSubscriptionStatus(stripeStatus: Stripe.Subscription.Status): SubscriptionStatus {
        const statusMap: Record<Stripe.Subscription.Status, SubscriptionStatus> = {
            'active': 'active',
            'canceled': 'canceled',
            'incomplete': 'unpaid',
            'incomplete_expired': 'canceled',
            'past_due': 'past_due',
            'trialing': 'trialing',
            'unpaid': 'unpaid',
            'paused': 'canceled',
        };

        return statusMap[stripeStatus] || 'canceled';
    }

    private generateSubscriptionId(): string {
        return `sub_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    }
}