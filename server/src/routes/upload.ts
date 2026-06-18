import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { requireAuth } from '../middleware/auth';
import { uploadImage as uploadMiddleware } from '../middleware/upload';
import { uploadImage } from '../controllers/uploadController';

const router = Router();

router.post(
  '/image',
  requireAuth,
  (req: Request, res: Response, next: NextFunction) => {
    uploadMiddleware(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        const msg = err.code === 'LIMIT_FILE_SIZE' ? 'File too large (max 5MB)' : err.message;
        res.status(400).json({ message: msg });
        return;
      }
      if (err) {
        res.status(400).json({ message: err instanceof Error ? err.message : String(err) });
        return;
      }
      next();
    });
  },
  uploadImage,
);

export default router;
