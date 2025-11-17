import express from 'express';
import { generateReport } from '../controllers/reportsController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

// Route to generate reports
router.get('/generate', authenticate, generateReport);

export default router;