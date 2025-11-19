import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Get database path
const dbPath = path.join(process.cwd(), 'data', 'dnd2e.db');

// Ensure data directory exists
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize database
let db: Database.Database;

export function getDatabase(): Database.Database {
  if (!db) {
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    initializeSchema();
  }
  return db;
}

// Initialize database schema
function initializeSchema() {
  const db = getDatabase();

  // Spells table
  db.exec(`
    CREATE TABLE IF NOT EXISTS spells (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      level INTEGER NOT NULL,
      school TEXT NOT NULL,
      components TEXT NOT NULL,
      range TEXT,
      duration TEXT,
      casting_time TEXT,
      area_of_effect TEXT,
      saving_throw TEXT,
      description TEXT NOT NULL,
      source_book TEXT,
      source_page INTEGER
    )
  `);

  // Monsters table
  db.exec(`
    CREATE TABLE IF NOT EXISTS monsters (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      frequency TEXT,
      no_appearing TEXT,
      armor_class INTEGER,
      move TEXT,
      hit_dice TEXT,
      attacks TEXT,
      damage TEXT,
      special_attacks TEXT,
      special_defenses TEXT,
      magic_resistance TEXT,
      intelligence TEXT,
      alignment TEXT,
      size TEXT,
      morale TEXT,
      xp_value INTEGER,
      description TEXT,
      source_book TEXT,
      source_page INTEGER
    )
  `);

  // Classes table
  db.exec(`
    CREATE TABLE IF NOT EXISTS classes (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      prime_requisites TEXT,
      hit_die TEXT,
      allowed_alignments TEXT,
      allowed_races TEXT,
      source_book TEXT,
      source_page INTEGER
    )
  `);

  // Items table
  db.exec(`
    CREATE TABLE IF NOT EXISTS items (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT,
      description TEXT,
      value TEXT,
      weight TEXT,
      source_book TEXT,
      source_page INTEGER
    )
  `);

  // Rules table
  db.exec(`
    CREATE TABLE IF NOT EXISTS rules (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      source_book TEXT,
      source_page INTEGER
    )
  `);

  // Chats table
  db.exec(`
    CREATE TABLE IF NOT EXISTS chats (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      user_id TEXT
    )
  `);

  // Messages table
  db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      chat_id TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('user', 'assistant')),
      content TEXT NOT NULL,
      timestamp INTEGER NOT NULL,
      FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE
    )
  `);

  // Create indexes
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_spells_level ON spells(level);
    CREATE INDEX IF NOT EXISTS idx_spells_name ON spells(name);
    CREATE INDEX IF NOT EXISTS idx_monsters_name ON monsters(name);
    CREATE INDEX IF NOT EXISTS idx_chats_user ON chats(user_id);
    CREATE INDEX IF NOT EXISTS idx_messages_chat ON messages(chat_id);
  `);
}

export default getDatabase;
