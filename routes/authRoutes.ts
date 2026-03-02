import express from 'express';
const router = express.Router();

// POST /api/auth/login
router.post('/login', (req, res) => {
  res.status(501).json({ message: 'Not Implemented' });
});

export default router;