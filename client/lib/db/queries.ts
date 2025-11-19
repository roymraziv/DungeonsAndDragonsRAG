import { getDatabase } from './index';
import type { Spell, Monster, DndClass, Item, Rule, Chat, Message } from '../types';

// Spell queries
export function searchSpells(query: string, level?: number): Spell[] {
  const db = getDatabase();
  let sql = 'SELECT * FROM spells WHERE name LIKE ? OR description LIKE ?';
  const params: any[] = [`%${query}%`, `%${query}%`];

  if (level !== undefined) {
    sql += ' AND level = ?';
    params.push(level);
  }

  return db.prepare(sql).all(...params) as Spell[];
}

export function getSpellById(id: string): Spell | undefined {
  const db = getDatabase();
  return db.prepare('SELECT * FROM spells WHERE id = ?').get(id) as Spell | undefined;
}

export function getSpellByName(name: string): Spell | undefined {
  const db = getDatabase();
  return db.prepare('SELECT * FROM spells WHERE name LIKE ?').get(`%${name}%`) as Spell | undefined;
}

export function getAllSpells(): Spell[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM spells ORDER BY level, name').all() as Spell[];
}

export function getSpellsByLevel(level: number): Spell[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM spells WHERE level = ? ORDER BY name').all(level) as Spell[];
}

// Monster queries
export function searchMonsters(query: string): Monster[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM monsters WHERE name LIKE ? OR description LIKE ?')
    .all(`%${query}%`, `%${query}%`) as Monster[];
}

export function getMonsterById(id: string): Monster | undefined {
  const db = getDatabase();
  return db.prepare('SELECT * FROM monsters WHERE id = ?').get(id) as Monster | undefined;
}

export function getMonsterByName(name: string): Monster | undefined {
  const db = getDatabase();
  return db.prepare('SELECT * FROM monsters WHERE name LIKE ?').get(`%${name}%`) as Monster | undefined;
}

export function getAllMonsters(): Monster[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM monsters ORDER BY name').all() as Monster[];
}

export function getRandomMonster(): Monster | undefined {
  const db = getDatabase();
  return db.prepare('SELECT * FROM monsters ORDER BY RANDOM() LIMIT 1').get() as Monster | undefined;
}

// Class queries
export function getClassByName(name: string): DndClass | undefined {
  const db = getDatabase();
  return db.prepare('SELECT * FROM classes WHERE name LIKE ?').get(`%${name}%`) as DndClass | undefined;
}

export function getAllClasses(): DndClass[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM classes ORDER BY name').all() as DndClass[];
}

// Item queries
export function searchItems(query: string): Item[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM items WHERE name LIKE ? OR description LIKE ?')
    .all(`%${query}%`, `%${query}%`) as Item[];
}

export function getItemByName(name: string): Item | undefined {
  const db = getDatabase();
  return db.prepare('SELECT * FROM items WHERE name LIKE ?').get(`%${name}%`) as Item | undefined;
}

// Rule queries
export function searchRules(query: string): Rule[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM rules WHERE title LIKE ? OR content LIKE ? OR category LIKE ?')
    .all(`%${query}%`, `%${query}%`, `%${query}%`) as Rule[];
}

export function getRulesByCategory(category: string): Rule[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM rules WHERE category = ?').all(category) as Rule[];
}

// Generic content search
export function searchContent(query: string): {
  spells: Spell[];
  monsters: Monster[];
  classes: DndClass[];
  items: Item[];
  rules: Rule[];
} {
  return {
    spells: searchSpells(query),
    monsters: searchMonsters(query),
    classes: getAllClasses().filter(c =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase())
    ),
    items: searchItems(query),
    rules: searchRules(query)
  };
}

// Chat queries
export function saveChat(chat: Omit<Chat, 'id' | 'created_at' | 'updated_at'>): string {
  const db = getDatabase();
  const id = `chat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  const now = Date.now();

  db.prepare(`
    INSERT INTO chats (id, title, created_at, updated_at, user_id)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, chat.title, now, now, chat.user_id || null);

  return id;
}

export function updateChatTitle(id: string, title: string): void {
  const db = getDatabase();
  db.prepare('UPDATE chats SET title = ?, updated_at = ? WHERE id = ?')
    .run(title, Date.now(), id);
}

export function deleteChat(id: string): void {
  const db = getDatabase();
  db.prepare('DELETE FROM chats WHERE id = ?').run(id);
}

export function getChatById(id: string): Chat | undefined {
  const db = getDatabase();
  const chat = db.prepare('SELECT * FROM chats WHERE id = ?').get(id) as any;
  if (!chat) return undefined;

  return {
    ...chat,
    created_at: new Date(chat.created_at),
    updated_at: new Date(chat.updated_at)
  };
}

export function getChatHistory(userId?: string, limit: number = 50): Chat[] {
  const db = getDatabase();
  let sql = 'SELECT * FROM chats';
  const params: any[] = [];

  if (userId) {
    sql += ' WHERE user_id = ?';
    params.push(userId);
  }

  sql += ' ORDER BY updated_at DESC LIMIT ?';
  params.push(limit);

  const chats = db.prepare(sql).all(...params) as any[];
  return chats.map(chat => ({
    ...chat,
    created_at: new Date(chat.created_at),
    updated_at: new Date(chat.updated_at)
  }));
}

// Message queries
export function saveMessage(message: Omit<Message, 'id'>): string {
  const db = getDatabase();
  const id = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Update chat's updated_at timestamp
  db.prepare('UPDATE chats SET updated_at = ? WHERE id = ?')
    .run(Date.now(), message.chat_id);

  // Save message
  db.prepare(`
    INSERT INTO messages (id, chat_id, role, content, timestamp)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    id,
    message.chat_id,
    message.role,
    typeof message.content === 'string' ? message.content : JSON.stringify(message.content),
    message.timestamp instanceof Date ? message.timestamp.getTime() : Date.now()
  );

  return id;
}

export function getMessagesByChatId(chatId: string): Message[] {
  const db = getDatabase();
  const messages = db.prepare('SELECT * FROM messages WHERE chat_id = ? ORDER BY timestamp ASC')
    .all(chatId) as any[];

  return messages.map(msg => ({
    ...msg,
    timestamp: new Date(msg.timestamp),
    content: tryParseJSON(msg.content)
  }));
}

// Helper function to parse JSON content
function tryParseJSON(str: string): any {
  try {
    return JSON.parse(str);
  } catch {
    return str;
  }
}
