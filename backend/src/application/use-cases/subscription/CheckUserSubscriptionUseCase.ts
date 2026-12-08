import { ISubscriptionRepository } from '../../../domain/repositories/ISubscriptionRepository';
import { IUserRepository } from '../../../domain/repositories/IUserRepository';

export interface CheckUserSubscriptionDTO {
    userId: string;
}

export interface SubscriptionStatusResponse {
    hasSubscription: boolean;
    hasAccessToCourses: boolean;
    status: string | null;
    currentPlan: string | null;
    isTrialing: boolean;
    isInFreeTrial: boolean;
    freeTrialExpired: boolean;
    freeTrialEndDate: Date | null;
    trialConvertedToPaid: boolean;
    subscription: {
        id: string;
        plan: string;
        status: string;
        currentPeriodEnd: Date;
    } | null;
}

export class CheckUserSubscriptionUseCase {
    constructor(
        private subscriptionRepository: ISubscriptionRepository,
        private userRepository: IUserRepository
    ) { }

    async hasActiveAccess(userId: string): Promise<boolean> {
        try {
            const status = await this.execute({ userId });
            return status.hasAccessToCourses;
        } catch {
            return false;
        }
    }

    async execute(dto: CheckUserSubscriptionDTO): Promise<SubscriptionStatusResponse> {
        const user = await this.userRepository.findById(dto.userId);
        if (!user) {
            throw new Error('User not found');
        }

        const subscription = await this.subscriptionRepository.findByUserId(dto.userId);
        const activeSubscription = await this.subscriptionRepository.findActiveByUserId(dto.userId);

        const now = new Date();
        const isInFreeTrial = user.trialStartDate !== null &&
            user.trialEndDate !== null &&
            now < user.trialEndDate &&
            !subscription;

        const freeTrialExpired = user.trialEndDate !== null &&
            now >= user.trialEndDate &&
            !subscription;

        if (user.role === 'ADMIN') {
            return {
                hasSubscription: true,
                hasAccessToCourses: true,
                status: 'active',
                currentPlan: subscription ? subscription.subscriptionPlan : null,
                isTrialing: false,
                isInFreeTrial: false,
                freeTrialExpired: false,
                freeTrialEndDate: null,
                trialConvertedToPaid: user.trialConvertedToPaid,
                subscription: null,
            };
        }

        const hasSubscription = subscription !== null;

        let actualStatus = subscription ? subscription.status : (isInFreeTrial ? 'free_trial' : null);
        let isSubscriptionValid = false;

        if (subscription) {
            const subscriptionEndDate = new Date(subscription.currentPeriodEnd);
            const hasExpired = now >= subscriptionEndDate;

            if (hasExpired && (subscription.status === 'trialing' || subscription.status === 'active')) {
                actualStatus = 'expired';
                isSubscriptionValid = false;
            } else {
                isSubscriptionValid = ['active', 'trialing'].includes(subscription.status);
            }
        }

        const hasAccessToCourses = Boolean((subscription && isSubscriptionValid) || isInFreeTrial);
        const currentPlan = subscription ? subscription.subscriptionPlan : null;
        const isTrialing = (subscription?.status === 'trialing' && isSubscriptionValid) || isInFreeTrial;

        return {
            hasSubscription,
            hasAccessToCourses,
            status: actualStatus,
            currentPlan,
            isTrialing,
            isInFreeTrial,
            freeTrialExpired,
            freeTrialEndDate: user.trialEndDate,
            trialConvertedToPaid: user.trialConvertedToPaid,
            subscription: subscription
                ? {
                    id: subscription.id,
                    plan: subscription.subscriptionPlan,
                    status: actualStatus || 'inactive',
                    currentPeriodEnd: subscription.currentPeriodEnd,
                }
                : null,
        };
    }
}