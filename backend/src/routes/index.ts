import { Router } from 'express';
import multer from 'multer';
import { config } from '../config/index.js';
import { handleFileUpload, getFilePreview } from '../controllers/uploadController.js';
import {
  getSessionStatus,
  getSessions,
  getActiveSessionsList,
  getSessionLeads,
  getSessionAnalytics,
  handleResumeSession,
} from '../controllers/sessionController.js';
import {
  getGoogleAuthUrl,
  handleGoogleCallback,
  checkGoogleAuth,
  handleExportToSheets,
  handleInitializeSheets,
} from '../controllers/sheetsController.js';
import {
  saveAnthropicKey,
  saveServiceAccount,
  testConfiguration,
} from '../controllers/configController.js';

const router = Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: config.upload.uploadDir,
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '-' + file.originalname);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: config.upload.maxFileSize,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];

    if (allowedTypes.includes(file.mimetype) || file.originalname.match(/\.(csv|xlsx|xls)$/)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only CSV and Excel files are allowed.'));
    }
  },
});

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// File upload routes
router.post('/upload', upload.single('file'), handleFileUpload);
router.post('/upload/preview', upload.single('file'), getFilePreview);

// Session routes
router.get('/sessions', getSessions);
router.get('/sessions/active', getActiveSessionsList);
router.get('/sessions/:sessionId', getSessionStatus);
router.get('/sessions/:sessionId/leads', getSessionLeads);
router.get('/sessions/:sessionId/analytics', getSessionAnalytics);
router.post('/sessions/:sessionId/resume', handleResumeSession);

// Google Sheets routes
router.get('/sheets/auth', getGoogleAuthUrl);
router.get('/sheets/callback', handleGoogleCallback);
router.get('/sheets/auth/status', checkGoogleAuth);
router.post('/sheets/initialize', handleInitializeSheets);
router.post('/sheets/export/:sessionId', handleExportToSheets);

// Configuration routes (for automated setup)
router.post('/config/anthropic-key', saveAnthropicKey);
router.post('/config/service-account', saveServiceAccount);
router.post('/config/test', testConfiguration);

export default router;
