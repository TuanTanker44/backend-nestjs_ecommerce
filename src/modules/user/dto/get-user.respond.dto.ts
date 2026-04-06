export class GetUserResponseDto {
  email!: string;
  username?: string;
  provider!: 'LOCAL' | 'GOOGLE' | 'FACEBOOK';
  firstName?: string;
  lastName?: string;
  fullName?: string;
  address?: string[];
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  phone?: string;
  birthDate?: string;
  avatarUrl?: string;
  lastLoginAt?: Date;
  createdAt!: Date;
  updatedAt!: Date;
}
