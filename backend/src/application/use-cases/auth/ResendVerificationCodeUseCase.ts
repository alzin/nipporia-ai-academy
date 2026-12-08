import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { IEmailService } from '../../../domain/services/IEmailService';
export interface ResendVerificationCodeDTO {
    email: string;
}

export class ResendVerificationCodeUseCase {
    constructor(
        private userRepository: IUserRepository,
        private emailService: IEmailService
    ) { }

    async execute(dto: ResendVerificationCodeDTO): Promise<{ verificationCode: string }> {
        const user = await this.userRepository.findByEmail(dto.email);
        if (!user) {
            throw new Error('User not found');
        }

        if (user.isverify) {
            throw new Error('Email already verified');
        }

        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

        const expirationDate = new Date();
        expirationDate.setMinutes(expirationDate.getMinutes() + 10);
        user.verificationCode = verificationCode
        user.exprirat = expirationDate;
        user.updatedAt = new Date();

        await this.userRepository.update(user);

        await this.emailService.sendVerificationCode(dto.email, verificationCode);

        return { verificationCode };
    }
}