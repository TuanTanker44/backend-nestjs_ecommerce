import { Role } from '../enums/role.enum';

export interface JwtPayload {
  userId: string;
  email: string;
  status: string;
  roles: Role[];
  tokenVersion: number;
}
