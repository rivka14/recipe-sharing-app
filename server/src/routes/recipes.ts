import { Router } from 'express';
import {
  getAll,
  getById,
  create,
  update,
  remove,
  toggleLike,
  getMyLikes,
} from '../controllers/recipeController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/me/likes', requireAuth, getMyLikes);
router.get('/', getAll);
router.get('/:id', getById);
router.post('/', requireAuth, create);
router.put('/:id', requireAuth, update);
router.delete('/:id', requireAuth, remove);
router.post('/:id/like', requireAuth, toggleLike);

export default router;
