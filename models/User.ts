
import { UserRole } from '../../types';

export interface IUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // Real implementation would have this
  role: UserRole;
  isActivated: boolean;
  createdAt: Date;
  updatedAt: Date;
}
