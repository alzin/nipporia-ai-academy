import { PaymentService } from "../../../infrastructure/services/PaymentService";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { MembershipPlan, PLAN_LABELS } from "./CreateCheckoutSessionUseCase";

export interface VerifyCheckoutSessionRequest {
    sessionId: string;
}

export interface VerifyCheckoutSessionResponse {
    status: string;
    paymentIntentId: any;
    metadata: any;
    transactionDetails: {
        transactionId: string;
        name: string;
        value: number;
        currency: string;
        plan: string;
        subscriptionId: string;
        customerId: string;
        isTrial: boolean;
        interval: string;
    };
    trialConversion: {
        wasInFreeTrial: boolean;
        isFirstConversion: boolean;
    };
    isFirstEverPaid: boolean;
}

export class VerifyCheckoutSessionUseCase {
    constructor(
        private paymentService: PaymentService,
        private userRepository?: IUserRepository
    ) { }

    async execute(request: VerifyCheckoutSessionRequest): Promise<VerifyCheckoutSessionResponse> {
        const { sessionId } = request;

        const session = await this.paymentService.retrieveCheckoutSession(sessionId);

        if (!session) {
            throw new Error('Session not found');
        }

        const planType = session.metadata?.planType || 'unknown_plan';
        const planLabel = PLAN_LABELS[planType as MembershipPlan] || 'メンバーシップ';
        const planName = `Nipporia AI Academy ${planLabel}`;
        const isTrial = session.total_details?.amount_tax === 0 && session.amount_total === 0;

        let finalValue = session.amount_total || 0;

        if (finalValue === 0) {
            if (session.line_items?.data?.[0]?.price?.unit_amount) {
                finalValue = session.line_items.data[0].price.unit_amount;
            }
        }

        let wasInFreeTrial = false;
        let isFirstConversion = false;
        let isFirstEverPaid = false;

        const userId = session.metadata?.userId;
        if (userId && this.userRepository) {
            const user = await this.userRepository.findById(userId);
            if (user) {
                wasInFreeTrial = user.trialStartDate !== null && user.trialEndDate !== null;

                isFirstConversion = wasInFreeTrial && !isTrial && user.trialConvertedToPaid;

                if (!user.hasEverPaid && !isTrial) {
                    isFirstEverPaid = true;

                    user.hasEverPaid = true;
                    await this.userRepository.update(user);

                    console.log(`✅ First-time paid subscription for user ${userId}. GA4 tracking enabled. Flag set permanently.`);
                } else if (user.hasEverPaid) {
                    console.log(`ℹ️ User ${userId} has already made a payment before (hasEverPaid=true). Not counting as first payment.`);
                }
            }
        }

        return {
            status: session.payment_status,
            paymentIntentId: session.payment_intent,
            metadata: session.metadata,
            transactionDetails: {
                transactionId: session.id,
                name: planName,
                value: finalValue,
                currency: session.currency?.toUpperCase() || 'JPY',
                plan: planType,
                subscriptionId: session.subscription as string || 'sub_pending',
                customerId: session.customer as string || 'cus_guest',
                isTrial: isTrial,
                interval: planType === 'yearly' ? 'yearly' : 'monthly'
            },
            trialConversion: {
                wasInFreeTrial,
                isFirstConversion,
            },
            isFirstEverPaid,
        };
    }
}