import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { ITokenService } from '../../../domain/services/ITokenService';
import { ENV_CONFIG } from '../../../infrastructure/config/env.config';

export interface VerifyEmailDTO {
    email: string;
    code: string;
    skipTrialSetup?: boolean;
}

export class VerifyEmailUseCase {
    private readonly FREE_TRIAL_DAYS = ENV_CONFIG.FREE_TRIAL_DAYS;

    constructor(
        private userRepository: IUserRepository,
        private tokenService: ITokenService,
    ) { }

    async execute(dto: VerifyEmailDTO) {
        const user = await this.userRepository.findByEmail(dto.email);
        if (!user) {
            throw new Error('User not found');
        }

        if (user.isverify) {
            throw new Error('Email already verified');
        }

        if (dto.code !== user.verificationCode) {
            throw new Error('Invalid verification code');
        }

        if (user.exprirat && new Date() > user.exprirat) {
            throw new Error('Verification code expired');
        }

        user.verificationCode = null
        user.isverify = true;
        user.exprirat = null;
        user.updatedAt = new Date();

        if (!dto.skipTrialSetup && this.FREE_TRIAL_DAYS > 0) {
            const trialStartDate = new Date();
            const trialEndDate = new Date();
            trialEndDate.setDate(trialEndDate.getDate() + this.FREE_TRIAL_DAYS);

            user.trialStartDate = trialStartDate;
            user.trialEndDate = trialEndDate;
            user.trialConvertedToPaid = false;
        }

        await this.userRepository.update(user);

        const tokenPair = this.tokenService.generateTokenPair({
            userId: user.id,
            email: user.email,
            role: user.role
        });

        const csrfToken = this.tokenService.generateCSRFToken();

        return {
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            },
            tokens: tokenPair,
            csrfToken,
            trialInfo: {
                isInFreeTrial: !dto.skipTrialSetup && this.FREE_TRIAL_DAYS > 0 && !!user.trialStartDate,
                trialEndDate: user.trialEndDate,
            }
        };
    }
}