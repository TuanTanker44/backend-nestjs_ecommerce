export class GetUserResponseDto {
  id!: string;

  email!: string;
  username?: string;

  provider!: 'LOCAL' | 'GOOGLE' | 'FACEBOOK';

  firstName?: string;
  lastName?: string;
  fullName?: string;

  address?: string[];

  gender?: 'MALE' | 'FEMALE' | 'OTHER';

  phone?: string;
  birthDate?: Date;

  avatarUrl?: string;

  roles!: string[];

  status!: 'ACTIVE' | 'INACTIVE' | 'BANNED';

  lastLoginAt?: Date;

  createdAt!: Date;
  updatedAt!: Date;
}
