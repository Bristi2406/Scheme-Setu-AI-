import express from 'express';
import {
  createScheme,
  getRecentlyViewedSchemes,
  getRecommendedSchemes,
  getSavedSchemes,
  getSchemeById,
  getSchemes,
  removeSavedScheme,
  saveScheme,
  searchSchemes,
} from '../controllers/schemeController';
import { optionalProtect, protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', getSchemes);
router.get('/search', optionalProtect, searchSchemes);
router.get('/recommended', protect, getRecommendedSchemes);
router.get('/saved', protect, getSavedSchemes);
router.get('/recently-viewed', protect, getRecentlyViewedSchemes);
router.post('/save/:id', protect, saveScheme);
router.delete('/save/:id', protect, removeSavedScheme);
router.get('/:id', optionalProtect, getSchemeById);
router.post('/', protect, createScheme);

export default router;
