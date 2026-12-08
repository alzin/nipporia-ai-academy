import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { IProfileRepository } from '../../../domain/repositories/IProfileRepository';
import { User, UserRole } from '../../../domain/entities/User';
import { Profile } from '../../../domain/entities/Profile';
import { IEmailService } from '../../../domain/services/IEmailService';
import { IPasswordService } from '../../../domain/services/IPasswordService';
import { IPaymentService } from '../../../domain/services/IPaymentService';

export interface RegisterUserDTO {
  email: string;
  stripePaymentIntentId: string;
  marketingEmails?: boolean;
}

export interface RegisterUserWithPasswordDTO {
  email: string;
  stripePaymentIntentId: string | undefined;
  name: string,
  password: string
}

export class RegisterUserUseCase {
  constructor(
    private userRepository: IUserRepository,
    private profileRepository: IProfileRepository,
    private emailService: IEmailService,
    private passwordService: IPasswordService,
  ) { }

  async execute(dto: RegisterUserDTO): Promise<{ user: User; temporaryPassword: string }> {

    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const temporaryPassword = this.passwordService.generateTemporaryPassword();
    const hashedPassword = await this.passwordService.hash(temporaryPassword);

    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expirationDate = new Date();
    expirationDate.setMinutes(expirationDate.getMinutes() + 10);

    const user = new User(
      `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`,
      dto.email.trim(),
      hashedPassword,
      UserRole.STUDENT,
      true,
      false,
      verificationCode,
      expirationDate,
      false,
      dto.marketingEmails || false,
      null,
      null,
      false,
      false,
      new Date(),
      new Date()
    );

    const savedUser = await this.userRepository.create(user);

    return { user: savedUser, temporaryPassword };
  }

  async executeWithPassword(dto: RegisterUserWithPasswordDTO): Promise<{ user: User }> {

    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (!existingUser) {
      throw new Error('User not found');
    }

    const hashedPassword = await this.passwordService.hash(dto.password);

    existingUser.password = hashedPassword;
    existingUser.updatedAt = new Date();

    await this.userRepository.update(existingUser);

    const profile = new Profile(
      `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`,
      existingUser.id,
      dto.name,
      '',
      new Date(),
      new Date()
    );

    await this.profileRepository.create(profile);

    await this.emailService.sendWelcomeEmailWithoutPassword(dto.email, dto.name);

    return { user: existingUser };
  }
}