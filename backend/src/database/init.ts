import { mkdirSync, existsSync } from 'fs';
import { dirname } from 'path';
import { config } from '../config/index.js';
import { initializeDatabase, runMigrations } from './db.js';

/**
 * Initialize database and run migrations
 */
async function init() {
  try {
    console.log('Starting database initialization...');

    // Ensure database directory exists
    const dbDir = dirname(config.database.path);
    if (!existsSync(dbDir)) {
      mkdirSync(dbDir, { recursive: true });
      console.log(`Created database directory: ${dbDir}`);
    }

    // Initialize database connection
    initializeDatabase();
    console.log('Database connection established');

    // Run migrations
    runMigrations();
    console.log('Database schema created successfully');

    console.log('✓ Database initialization complete!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Database initialization failed:', error);
    process.exit(1);
  }
}

init();
