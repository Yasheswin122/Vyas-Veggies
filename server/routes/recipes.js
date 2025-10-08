import express from 'express';
import {
  getRecipes,
  getRecipe,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  addRecipeReview,
  getFeaturedRecipes
} from '../controllers/recipeController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getRecipes)
  .post(protect, authorize('admin'), createRecipe);

router.get('/featured', getFeaturedRecipes);

router.route('/:id')
  .get(getRecipe)
  .put(protect, authorize('admin'), updateRecipe)
  .delete(protect, authorize('admin'), deleteRecipe);

router.post('/:id/reviews', protect, addRecipeReview);

export default router;
