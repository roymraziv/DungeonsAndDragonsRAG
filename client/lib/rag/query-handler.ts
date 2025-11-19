import type { RAGQuery, RAGResponse } from '../types';
import {
  searchSpells,
  getSpellByName,
  searchMonsters,
  getMonsterByName,
  getRandomMonster,
  getClassByName,
  searchItems,
  getItemByName,
  searchRules,
  searchContent,
  getAllSpells,
  getSpellsByLevel,
} from '../db/queries';
import {
  formatSpellCard,
  formatMonsterStatBlock,
  formatClassInfo,
  formatItemCard,
  formatRuleText,
} from './content-formatter';

// TODO: Backend integration - Real RAG pipeline
// Current: Mock responses from SQLite
// Future: POST /api/v1/rag/query with vector search

export async function processQuery(ragQuery: RAGQuery): Promise<RAGResponse> {
  const query = ragQuery.query.toLowerCase().trim();

  // Detect query type and process accordingly

  // Random monster request
  if (query.includes('random monster') || query.includes('random creature')) {
    const monster = getRandomMonster();
    if (monster) {
      return {
        content: formatMonsterStatBlock(monster),
        sources: [`${monster.source_book} p.${monster.source_page}`],
        follow_ups: [
          'Tell me about another monster',
          'What are its weaknesses?',
          'How would you use this in an encounter?',
        ],
      };
    }
  }

  // Spell queries
  if (
    query.includes('spell') ||
    query.includes('magic missile') ||
    query.includes('fireball') ||
    query.includes('lightning bolt') ||
    query.includes('shield') ||
    query.includes('cure') ||
    query.includes('sleep') ||
    query.includes('invisibility') ||
    query.includes('haste') ||
    query.includes('detect magic') ||
    query.includes('hold person')
  ) {
    // Check for spell list request
    if (query.includes('list') || query.includes('show me') || query.includes('all')) {
      const levelMatch = query.match(/(\d+)(st|nd|rd|th)?\s+level/);
      const spells = levelMatch
        ? getSpellsByLevel(parseInt(levelMatch[1]))
        : getAllSpells();

      if (spells.length > 0) {
        const spellList = spells.map((s) => `- ${s.name} (Level ${s.level})`).join('\n');
        return {
          content: {
            type: 'spell',
            data: spells,
            formatted: `**Available Spells:**\n\n${spellList}`,
          },
          sources: ['PHB'],
          follow_ups: spells.slice(0, 3).map((s) => `Tell me about ${s.name}`),
        };
      }
    }

    // Direct spell lookup
    const spellNames = [
      'magic missile',
      'fireball',
      'lightning bolt',
      'shield',
      'cure light wounds',
      'sleep',
      'invisibility',
      'haste',
      'detect magic',
      'hold person',
    ];

    for (const spellName of spellNames) {
      if (query.includes(spellName)) {
        const spell = getSpellByName(spellName);
        if (spell) {
          return {
            content: formatSpellCard(spell),
            sources: [`${spell.source_book} p.${spell.source_page}`],
            follow_ups: [
              'How does this compare to similar spells?',
              'What class can cast this?',
              'Show me other spells of this level',
            ],
          };
        }
      }
    }

    // General spell search
    const spells = searchSpells(query);
    if (spells.length > 0) {
      return {
        content: formatSpellCard(spells[0]),
        sources: [`${spells[0].source_book} p.${spells[0].source_page}`],
      };
    }
  }

  // Monster queries
  if (
    query.includes('monster') ||
    query.includes('creature') ||
    query.includes('goblin') ||
    query.includes('orc') ||
    query.includes('skeleton') ||
    query.includes('zombie') ||
    query.includes('ogre') ||
    query.includes('troll') ||
    query.includes('wyvern') ||
    query.includes('spider') ||
    query.includes('gelatinous') ||
    query.includes('wolf')
  ) {
    const monsterNames = [
      'goblin',
      'orc',
      'skeleton',
      'zombie',
      'ogre',
      'troll',
      'wyvern',
      'giant spider',
      'gelatinous cube',
      'dire wolf',
    ];

    for (const monsterName of monsterNames) {
      if (query.includes(monsterName)) {
        const monster = getMonsterByName(monsterName);
        if (monster) {
          return {
            content: formatMonsterStatBlock(monster),
            sources: [`${monster.source_book} p.${monster.source_page}`],
            follow_ups: [
              'Tell me about another monster',
              'What level party could fight this?',
              'What are its weaknesses?',
            ],
          };
        }
      }
    }

    // General monster search
    const monsters = searchMonsters(query);
    if (monsters.length > 0) {
      return {
        content: formatMonsterStatBlock(monsters[0]),
        sources: [`${monsters[0].source_book} p.${monsters[0].source_page}`],
      };
    }
  }

  // Class queries
  if (
    query.includes('class') ||
    query.includes('fighter') ||
    query.includes('wizard') ||
    query.includes('cleric') ||
    query.includes('thief')
  ) {
    const classNames = ['fighter', 'wizard', 'cleric', 'thief'];

    for (const className of classNames) {
      if (query.includes(className)) {
        const dndClass = getClassByName(className);
        if (dndClass) {
          return {
            content: formatClassInfo(dndClass),
            sources: [`${dndClass.source_book} p.${dndClass.source_page}`],
            follow_ups: [
              'What are the best races for this class?',
              'Tell me about another class',
              'What weapons can this class use?',
            ],
          };
        }
      }
    }
  }

  // Item queries
  if (query.includes('item') || query.includes('magic') || query.includes('sword') || query.includes('potion')) {
    const items = searchItems(query);
    if (items.length > 0) {
      return {
        content: formatItemCard(items[0]),
        sources: [`${items[0].source_book} p.${items[0].source_page}`],
      };
    }
  }

  // Rule queries
  if (
    query.includes('rule') ||
    query.includes('how does') ||
    query.includes('how do') ||
    query.includes('initiative') ||
    query.includes('saving throw') ||
    query.includes('spell casting')
  ) {
    const rules = searchRules(query);
    if (rules.length > 0) {
      return {
        content: formatRuleText(rules[0]),
        sources: [`${rules[0].source_book} p.${rules[0].source_page}`],
        follow_ups: [
          'Tell me about another rule',
          'Give me an example',
          'How has this changed in other editions?',
        ],
      };
    }
  }

  // Generic search
  const results = searchContent(query);
  if (results.spells.length > 0) {
    return {
      content: formatSpellCard(results.spells[0]),
      sources: [`${results.spells[0].source_book} p.${results.spells[0].source_page}`],
    };
  }
  if (results.monsters.length > 0) {
    return {
      content: formatMonsterStatBlock(results.monsters[0]),
      sources: [`${results.monsters[0].source_book} p.${results.monsters[0].source_page}`],
    };
  }
  if (results.items.length > 0) {
    return {
      content: formatItemCard(results.items[0]),
      sources: [`${results.items[0].source_book} p.${results.items[0].source_page}`],
    };
  }

  // No results found
  return {
    content: {
      type: 'rule',
      data: null,
      formatted: `I couldn't find specific information about "${ragQuery.query}" in the D&D 2nd Edition database.

Try asking about:
- Spells (e.g., "What is Fireball?")
- Monsters (e.g., "Tell me about Goblins")
- Classes (e.g., "Describe the Fighter class")
- Rules (e.g., "How does initiative work?")
- Items (e.g., "What is a +1 Longsword?")`,
    },
    sources: [],
    follow_ups: [
      'Show me a list of spells',
      'Give me a random monster',
      'Tell me about the Fighter class',
    ],
  };
}
