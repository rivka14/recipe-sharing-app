import multer, { Multer } from 'multer';
import { RequestHandler } from 'express';
import { getCloudinaryStorage } from '../config/cloudinary';

let _upload: Multer | null = null;

function getUpload(): Multer {
  if (!_upload) {
    _upload = multer({
      storage: getCloudinaryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true);
        else cb(new Error('Only image files are allowed'));
      },
    });
  }
  return _upload;
}

export const uploadImage: RequestHandler = (req, res, next) => {
  getUpload().single('image')(req, res, next);
};
