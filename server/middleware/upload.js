import multer from 'multer';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export const PRIVATE_UPLOAD_DIR = path.resolve(process.cwd(), 'private_uploads');

const ALLOWED_MIME_MAP = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

function ensureUploadDir() {
  if (!fs.existsSync(PRIVATE_UPLOAD_DIR)) {
    fs.mkdirSync(PRIVATE_UPLOAD_DIR, { recursive: true, mode: 0o700 });
  }
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    try {
      ensureUploadDir();
      cb(null, PRIVATE_UPLOAD_DIR);
    } catch (err) {
      cb(err, PRIVATE_UPLOAD_DIR);
    }
  },
  filename: (_req, file, cb) => {
    const ext = ALLOWED_MIME_MAP[file.mimetype];
    if (!ext) {
      return cb(new Error('Unsupported image format. Please upload a JPG, PNG, or WebP photo.'), '');
    }
    const safeName = `${Date.now()}-${crypto.randomBytes(16).toString('hex')}${ext}`;
    const resolved = path.resolve(PRIVATE_UPLOAD_DIR, safeName);
    if (!resolved.startsWith(PRIVATE_UPLOAD_DIR + path.sep)) {
      return cb(new Error('Invalid upload path.'), '');
    }
    cb(null, safeName);
  },
});

export const privatePhotoUpload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB max
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_MAP[file.mimetype]) {
      return cb(new Error('Only JPG, PNG, or WebP images are accepted for optional photo uploads.'));
    }
    cb(null, true);
  },
});
