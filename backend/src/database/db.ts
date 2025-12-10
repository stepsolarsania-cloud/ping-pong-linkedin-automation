import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import { join } from 'path';
import { config } from '../config/index.js';

let db: Database.Database | null = null;

/**
 * Initialize database connection
 */
export function initializeDatabase(): Database.Database {
  if (db) {
    return db;
  }

  const dbPath = config.database.path;

  // Create database connection
  db = new Database(dbPath, {
    verbose: config.server.env === 'development' ? console.log : undefined,
  });

  // Enable foreign keys
  db.pragma('foreign_keys = ON');

  // Enable WAL mode for better concurrency
  db.pragma('journal_mode = WAL');

  console.log(`Database initialized at: ${dbPath}`);

  return db;
}

/**
 * Run database schema initialization
 */
export function runMigrations() {
  const database = getDatabase();

  const schemaPath = join(__dirname, 'schema.sql');
  const schema = readFileSync(schemaPath, 'utf-8');

  // Execute the entire schema as one statement
  // SQLite handles multiple statements separated by semicolons in exec()
  database.exec(schema);

  console.log('Database migrations completed successfully');
}

/**
 * Get database instance
 */
export function getDatabase(): Database.Database {
  if (!db) {
    throw new Error('Database not initialized. Call initializeDatabase() first.');
  }
  return db;
}

/**
 * Close database connection
 */
export function closeDatabase() {
  if (db) {
    db.close();
    db = null;
    console.log('Database connection closed');
  }
}

/**
 * Execute a database transaction
 */
export function transaction<T>(fn: (db: Database.Database) => T): T {
  const database = getDatabase();
  const txn = database.transaction(fn);
  return txn(database);
}

/**
 * Health check for database
 */
export function checkDatabaseHealth(): boolean {
  try {
    const database = getDatabase();
    const result = database.prepare('SELECT 1 as health').get() as { health: number };
    return result.health === 1;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
}
