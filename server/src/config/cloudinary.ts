import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

function getStorage() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  return new CloudinaryStorage({
    cloudinary,
    params: {
      folder: 'recipe-platform',
      allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
      transformation: [{ width: 1200, height: 1200, crop: 'limit', quality: 'auto:good' }],
    } as Record<string, unknown>,
  });
}

let _storage: CloudinaryStorage | null = null;

export function getCloudinaryStorage(): CloudinaryStorage {
  if (!_storage) _storage = getStorage();
  return _storage;
}

export default cloudinary;
