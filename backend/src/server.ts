import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { mkdirSync, existsSync } from 'fs';
import { config, validateConfig } from './config/index.js';
import { initializeDatabase } from './database/db.js';
import { log } from './utils/logger.js';
import router from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

/**
 * Initialize and start the Express server
 */
async function startServer() {
  try {
    // Validate configuration
    const configValidation = validateConfig();
    if (!configValidation.valid) {
      log.error('Configuration validation failed:');
      configValidation.errors.forEach((error) => log.error(`  - ${error}`));
      process.exit(1);
    }

    // Ensure upload directory exists
    if (!existsSync(config.upload.uploadDir)) {
      mkdirSync(config.upload.uploadDir, { recursive: true });
      log.info(`Created upload directory: ${config.upload.uploadDir}`);
    }

    // Initialize database
    initializeDatabase();
    log.info('Database initialized successfully');

    // Create Express app
    const app = express();

    // Middleware
    app.use(helmet());
    app.use(
      cors({
        origin: (origin, callback) => {
          // Allow frontend, Chrome extensions, and no origin (for testing)
          const allowedOrigins = [
            config.server.frontendUrl,
            'http://localhost:5173',
            'http://localhost:5174',
            'http://localhost:5175',
            'http://localhost:5176',
            'http://localhost:5177',
          ];

          // Allow Chrome extension requests (origin will be like chrome-extension://xxxxx)
          if (!origin || origin.startsWith('chrome-extension://') || allowedOrigins.includes(origin)) {
            callback(null, true);
          } else {
            callback(new Error('Not allowed by CORS'));
          }
        },
        credentials: true,
      })
    );
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Request logging
    app.use((req, _res, next) => {
      log.info(`${req.method} ${req.path}`);
      next();
    });

    // API routes
    app.use('/api', router);

    // Error handlers
    app.use(notFoundHandler);
    app.use(errorHandler);

    // Start server
    const port = config.server.port;
    app.listen(port, () => {
      log.info(`🚀 Server running on port ${port}`);
      log.info(`📊 Environment: ${config.server.env}`);
      log.info(`🔗 Frontend URL: ${config.server.frontendUrl}`);
      log.info(`✅ IAM Lead Qualifier API is ready!`);
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      log.info('SIGTERM received, shutting down gracefully...');
      process.exit(0);
    });

    process.on('SIGINT', () => {
      log.info('SIGINT received, shutting down gracefully...');
      process.exit(0);
    });
  } catch (error) {
    log.error('Failed to start server', error);
    process.exit(1);
  }
}

// Start the server
startServer();
