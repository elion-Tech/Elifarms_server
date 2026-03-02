
import express from 'express';
import { createRequest, reviewRequest, approveRequest } from '../controllers/financeController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../../types';

const router = express.Router();

router.post('/requests', authenticate, authorize([UserRole.SALES_PROCUREMENT]), createRequest);
router.patch('/requests/:requestId/review', authenticate, authorize([UserRole.ACCOUNTANT]), reviewRequest);
router.patch('/requests/:requestId/approve', authenticate, authorize([UserRole.ADMIN]), approveRequest);

export default router;
