
import { RequestStatus } from '../../types';

export interface IFundRequest {
  id: string;
  requesterId: string;
  amount: number;
  purpose: string;
  category: 'LABOUR' | 'EQUIPMENT' | 'TRANSPORT' | 'EMERGENCY' | 'PROCUREMENT';
  status: RequestStatus;
  reviewedBy?: string; // Accountant ID
  approvedBy?: string; // Admin ID
  auditLog: {
    action: string;
    actorId: string;
    timestamp: Date;
    note?: string;
  }[];
  createdAt: Date;
}
