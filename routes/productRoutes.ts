import express from 'express';
const router = express.Router();

// GET /api/products
router.get('/', (req, res) => {
  res.status(501).json({ message: 'Not Implemented' });
});

export default router;