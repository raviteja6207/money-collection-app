import { Router } from 'express';
import { createCollection, getCollections } from '../controllers/collectionsController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

// Route to create a new collection
router.post('/', authenticate, createCollection);

// Route to get all collections
router.get('/', authenticate, getCollections);

export default router;