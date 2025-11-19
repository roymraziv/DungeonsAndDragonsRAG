// Core content types for D&D 2e
export type ContentType = 'spell' | 'class' | 'race' | 'monster' | 'item' | 'rule';

// Spell interface
export interface Spell {
  id: string;
  name: string;
  level: number;
  school: string;
  components: string;
  range: string;
  duration: string;
  casting_time: string;
  area_of_effect: string;
  saving_throw: string;
  description: string;
  source_book: string;
  source_page: number;
}

// Monster interface
export interface Monster {
  id: string;
  name: string;
  frequency: string;
  no_appearing: string;
  armor_class: number;
  move: string;
  hit_dice: string;
  attacks: string;
  damage: string;
  special_attacks?: string;
  special_defenses?: string;
  magic_resistance?: string;
  intelligence: string;
  alignment: string;
  size: string;
  morale: string;
  xp_value: number;
  description: string;
  source_book: string;
  source_page: number;
}

// Class interface
export interface DndClass {
  id: string;
  name: string;
  description: string;
  prime_requisites: string;
  hit_die: string;
  allowed_alignments: string;
  allowed_races: string;
  source_book: string;
  source_page: number;
}

// Item interface
export interface Item {
  id: string;
  name: string;
  type: string;
  description: string;
  value: string;
  weight: string;
  source_book: string;
  source_page: number;
}

// Rule interface
export interface Rule {
  id: string;
  category: string;
  title: string;
  content: string;
  source_book: string;
  source_page: number;
}

// Chat interface
export interface Chat {
  id: string;
  title: string;
  created_at: Date;
  updated_at: Date;
  user_id?: string;
}

// Message interface
export interface Message {
  id: string;
  chat_id: string;
  role: 'user' | 'assistant';
  content: string | RichContent;
  timestamp: Date;
}

// Rich content interface for D&D content
export interface RichContent {
  type: ContentType;
  data: Spell | Monster | DndClass | Item | Rule | any;
  formatted: string; // Markdown or HTML
  sources?: string[]; // Optional source citations
  follow_ups?: string[]; // Optional follow-up suggestions
}

// RAG Query interface
export interface RAGQuery {
  query: string;
  context: Message[];
  chat_id: string;
}

// RAG Response interface
export interface RAGResponse {
  content: RichContent;
  sources: string[];
  follow_ups?: string[];
}
