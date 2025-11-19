import { getDatabase } from './index';

export function seedDatabase() {
  const db = getDatabase();

  // Check if already seeded
  const spellCount = db.prepare('SELECT COUNT(*) as count FROM spells').get() as { count: number };
  if (spellCount.count > 0) {
    console.log('Database already seeded');
    return;
  }

  console.log('Seeding database...');

  // Seed Spells (10 spells - levels 1-5)
  const spells = [
    {
      id: 'spell-1',
      name: 'Magic Missile',
      level: 1,
      school: 'Evocation',
      components: 'V, S',
      range: '60 yards',
      duration: 'Instantaneous',
      casting_time: '1',
      area_of_effect: '1-5 targets',
      saving_throw: 'None',
      description: 'A missile of magical energy darts forth from your fingertip and strikes its target, dealing 1d4+1 points of damage. The missile strikes unerringly, even if the target is in melee or has partial cover.',
      source_book: 'PHB',
      source_page: 172
    },
    {
      id: 'spell-2',
      name: 'Fireball',
      level: 3,
      school: 'Evocation',
      components: 'V, S, M',
      range: '100 yards',
      duration: 'Instantaneous',
      casting_time: '3',
      area_of_effect: '20-foot radius',
      saving_throw: 'Half',
      description: 'A fireball spell creates a small globe of fire that streaks from your fingertips to the location you specify, where it explodes in a fiery blast. All creatures in the area take 1d6 points of damage per caster level (maximum 10d6).',
      source_book: 'PHB',
      source_page: 165
    },
    {
      id: 'spell-3',
      name: 'Lightning Bolt',
      level: 3,
      school: 'Evocation',
      components: 'V, S, M',
      range: '40 yards',
      duration: 'Instantaneous',
      casting_time: '3',
      area_of_effect: '5 feet wide, 40 yards long',
      saving_throw: 'Half',
      description: 'Upon casting this spell, you release a powerful stroke of electrical energy that deals 1d6 points of damage per caster level (maximum 10d6) to each creature within its area.',
      source_book: 'PHB',
      source_page: 171
    },
    {
      id: 'spell-4',
      name: 'Shield',
      level: 1,
      school: 'Evocation',
      components: 'V, S',
      range: '0',
      duration: '5 rounds/level',
      casting_time: '1',
      area_of_effect: 'Personal',
      saving_throw: 'None',
      description: 'This spell creates an invisible, mobile disk of force that hovers in front of you. It negates magic missile attacks directed at you and improves your Armor Class by 4 against melee attacks.',
      source_book: 'PHB',
      source_page: 181
    },
    {
      id: 'spell-5',
      name: 'Cure Light Wounds',
      level: 1,
      school: 'Necromancy',
      components: 'V, S',
      range: 'Touch',
      duration: 'Permanent',
      casting_time: '5',
      area_of_effect: '1 creature',
      saving_throw: 'None',
      description: 'When laying hands upon a creature, you cause 1d8 points of wound or other injury damage to the creature\'s body to be healed. This healing cannot affect creatures without corporeal bodies.',
      source_book: 'PHB',
      source_page: 260
    },
    {
      id: 'spell-6',
      name: 'Sleep',
      level: 1,
      school: 'Enchantment/Charm',
      components: 'V, S, M',
      range: '30 yards',
      duration: '5 rounds/level',
      casting_time: '1',
      area_of_effect: '30-foot radius',
      saving_throw: 'None',
      description: 'A sleep spell causes a magical slumber to come upon creatures (other than undead and constructs). Creatures with the fewest Hit Dice are affected first.',
      source_book: 'PHB',
      source_page: 182
    },
    {
      id: 'spell-7',
      name: 'Invisibility',
      level: 2,
      school: 'Illusion/Phantasm',
      components: 'V, S, M',
      range: 'Touch',
      duration: 'Special',
      casting_time: '2',
      area_of_effect: '1 creature',
      saving_throw: 'None',
      description: 'The creature touched becomes invisible. The spell remains in effect until it is magically broken or dispelled, or the recipient attacks any creature.',
      source_book: 'PHB',
      source_page: 169
    },
    {
      id: 'spell-8',
      name: 'Haste',
      level: 3,
      school: 'Alteration',
      components: 'V, S, M',
      range: '60 yards',
      duration: '3 rounds + 1 round/level',
      casting_time: '3',
      area_of_effect: '40-foot radius',
      saving_throw: 'None',
      description: 'This spell enables you to move and act more quickly than normal. A hasted creature gains double its normal movement rate and may make one extra attack per round.',
      source_book: 'PHB',
      source_page: 168
    },
    {
      id: 'spell-9',
      name: 'Detect Magic',
      level: 1,
      school: 'Divination',
      components: 'V, S',
      range: '0',
      duration: '2 rounds/level',
      casting_time: '1',
      area_of_effect: '10-foot path, 60 feet long',
      saving_throw: 'None',
      description: 'You can detect magical radiations in a path 10 feet wide and up to 60 feet long. The spell can penetrate barriers but is blocked by 1 foot of stone or 1 inch of common metal.',
      source_book: 'PHB',
      source_page: 163
    },
    {
      id: 'spell-10',
      name: 'Hold Person',
      level: 2,
      school: 'Enchantment/Charm',
      components: 'V, S, M',
      range: '120 yards',
      duration: '2 rounds/level',
      casting_time: '5',
      area_of_effect: '1-4 persons',
      saving_throw: 'Negates',
      description: 'This spell holds 1-4 humans, demihumans, or humanoid creatures rigidly immobile for five or more rounds. The spell affects 1d4 individuals.',
      source_book: 'PHB',
      source_page: 169
    }
  ];

  const insertSpell = db.prepare(`
    INSERT INTO spells (id, name, level, school, components, range, duration, casting_time, area_of_effect, saving_throw, description, source_book, source_page)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const spell of spells) {
    insertSpell.run(
      spell.id, spell.name, spell.level, spell.school, spell.components,
      spell.range, spell.duration, spell.casting_time, spell.area_of_effect,
      spell.saving_throw, spell.description, spell.source_book, spell.source_page
    );
  }

  // Seed Monsters (10 monsters)
  const monsters = [
    {
      id: 'monster-1',
      name: 'Goblin',
      frequency: 'Common',
      no_appearing: '2-8',
      armor_class: 6,
      move: '6"',
      hit_dice: '1-1',
      attacks: '1',
      damage: '1-6',
      special_attacks: null,
      special_defenses: null,
      magic_resistance: null,
      intelligence: 'Average',
      alignment: 'Lawful Evil',
      size: 'Small',
      morale: 'Average',
      xp_value: 15,
      description: 'Goblins are small, evil humanoids that inhabit dark forests, caves, and ruined settlements. They have flat faces, broad noses, pointed ears, and wide mouths filled with sharp teeth.',
      source_book: 'MM',
      source_page: 46
    },
    {
      id: 'monster-2',
      name: 'Orc',
      frequency: 'Common',
      no_appearing: '2-12',
      armor_class: 6,
      move: '9"',
      hit_dice: '1',
      attacks: '1',
      damage: '1-8',
      special_attacks: null,
      special_defenses: null,
      magic_resistance: null,
      intelligence: 'Average',
      alignment: 'Lawful Evil',
      size: 'Medium',
      morale: 'Average',
      xp_value: 20,
      description: 'Orcs are aggressive humanoids that raid, pillage, and battle other creatures. They have gray skin, coarse hair, stooped postures, and pig-like faces with prominent teeth.',
      source_book: 'MM',
      source_page: 76
    },
    {
      id: 'monster-3',
      name: 'Skeleton',
      frequency: 'Common',
      no_appearing: '3-30',
      armor_class: 7,
      move: '12"',
      hit_dice: '1',
      attacks: '1',
      damage: '1-6',
      special_attacks: null,
      special_defenses: 'Half damage from edged weapons',
      magic_resistance: null,
      intelligence: 'Non',
      alignment: 'Neutral',
      size: 'Medium',
      morale: 'Special',
      xp_value: 25,
      description: 'Skeletons are animated bones of the dead, usually under the control of an evil cleric or wizard. They attack until destroyed and are immune to sleep, charm, and hold spells.',
      source_book: 'MM',
      source_page: 85
    },
    {
      id: 'monster-4',
      name: 'Zombie',
      frequency: 'Common',
      no_appearing: '2-20',
      armor_class: 8,
      move: '6"',
      hit_dice: '2',
      attacks: '1',
      damage: '1-8',
      special_attacks: null,
      special_defenses: 'Immune to sleep and charm',
      magic_resistance: null,
      intelligence: 'Non',
      alignment: 'Neutral',
      size: 'Medium',
      morale: 'Special',
      xp_value: 40,
      description: 'Zombies are animated corpses, mindless automatons that obey the commands of their creator. They move slowly but attack relentlessly.',
      source_book: 'MM',
      source_page: 103
    },
    {
      id: 'monster-5',
      name: 'Ogre',
      frequency: 'Common',
      no_appearing: '1-6',
      armor_class: 5,
      move: '9"',
      hit_dice: '4+1',
      attacks: '1',
      damage: '1-10',
      special_attacks: null,
      special_defenses: null,
      magic_resistance: null,
      intelligence: 'Low',
      alignment: 'Chaotic Evil',
      size: 'Large',
      morale: 'Average',
      xp_value: 175,
      description: 'Ogres are large, brutish humanoids standing 9-10 feet tall. They are lazy and greedy, preferring to take by force what they want from weaker creatures.',
      source_book: 'MM',
      source_page: 75
    },
    {
      id: 'monster-6',
      name: 'Troll',
      frequency: 'Uncommon',
      no_appearing: '1-8',
      armor_class: 4,
      move: '12"',
      hit_dice: '6+6',
      attacks: '3',
      damage: '1-4/1-4/1-8',
      special_attacks: 'Regeneration',
      special_defenses: 'Regenerates 3 hp/round',
      magic_resistance: null,
      intelligence: 'Low',
      alignment: 'Chaotic Evil',
      size: 'Large',
      morale: 'High',
      xp_value: 650,
      description: 'Trolls are horrid carnivores found in nearly every climate. They regenerate damage quickly, though fire and acid prevent regeneration.',
      source_book: 'MM',
      source_page: 93
    },
    {
      id: 'monster-7',
      name: 'Wyvern',
      frequency: 'Rare',
      no_appearing: '1-6',
      armor_class: 3,
      move: '6"/24"',
      hit_dice: '7+7',
      attacks: '2',
      damage: '2-12/2-8',
      special_attacks: 'Poison sting',
      special_defenses: null,
      magic_resistance: null,
      intelligence: 'Low',
      alignment: 'Neutral Evil',
      size: 'Huge',
      morale: 'High',
      xp_value: 1400,
      description: 'Wyverns are aggressive, evil-tempered, flying reptiles with a poisonous stinger on their tail. They resemble small dragons but are less intelligent.',
      source_book: 'MM',
      source_page: 100
    },
    {
      id: 'monster-8',
      name: 'Giant Spider',
      frequency: 'Common',
      no_appearing: '1-6',
      armor_class: 6,
      move: '15"',
      hit_dice: '2+2',
      attacks: '1',
      damage: '1-6',
      special_attacks: 'Poison bite, web',
      special_defenses: null,
      magic_resistance: null,
      intelligence: 'Low',
      alignment: 'Neutral',
      size: 'Large',
      morale: 'Average',
      xp_value: 120,
      description: 'Giant spiders are aggressive predators that trap prey in sticky webs. Their bite injects a deadly venom.',
      source_book: 'MM',
      source_page: 87
    },
    {
      id: 'monster-9',
      name: 'Gelatinous Cube',
      frequency: 'Uncommon',
      no_appearing: '1',
      armor_class: 8,
      move: '6"',
      hit_dice: '4',
      attacks: '1',
      damage: '2-8',
      special_attacks: 'Paralysis',
      special_defenses: 'Immune to lightning and cold',
      magic_resistance: null,
      intelligence: 'Non',
      alignment: 'Neutral',
      size: 'Large',
      morale: 'Special',
      xp_value: 270,
      description: 'A gelatinous cube is a nearly transparent ooze that scours dungeon corridors clean. It paralyzes victims on touch and slowly digests them.',
      source_book: 'MM',
      source_page: 45
    },
    {
      id: 'monster-10',
      name: 'Dire Wolf',
      frequency: 'Uncommon',
      no_appearing: '3-18',
      armor_class: 6,
      move: '18"',
      hit_dice: '3+3',
      attacks: '1',
      damage: '2-8',
      special_attacks: null,
      special_defenses: null,
      magic_resistance: null,
      intelligence: 'Semi',
      alignment: 'Neutral',
      size: 'Medium',
      morale: 'High',
      xp_value: 120,
      description: 'Dire wolves are large, intelligent wolves that hunt in packs. They are cunning predators and much more dangerous than normal wolves.',
      source_book: 'MM',
      source_page: 100
    }
  ];

  const insertMonster = db.prepare(`
    INSERT INTO monsters (id, name, frequency, no_appearing, armor_class, move, hit_dice, attacks, damage, special_attacks, special_defenses, magic_resistance, intelligence, alignment, size, morale, xp_value, description, source_book, source_page)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const monster of monsters) {
    insertMonster.run(
      monster.id, monster.name, monster.frequency, monster.no_appearing,
      monster.armor_class, monster.move, monster.hit_dice, monster.attacks,
      monster.damage, monster.special_attacks, monster.special_defenses,
      monster.magic_resistance, monster.intelligence, monster.alignment,
      monster.size, monster.morale, monster.xp_value, monster.description,
      monster.source_book, monster.source_page
    );
  }

  // Seed Classes (4 core classes)
  const classes = [
    {
      id: 'class-1',
      name: 'Fighter',
      description: 'A warrior skilled in combat and military tactics. Fighters can use any weapon and wear any armor.',
      prime_requisites: 'Strength',
      hit_die: 'd10',
      allowed_alignments: 'Any',
      allowed_races: 'All',
      source_book: 'PHB',
      source_page: 25
    },
    {
      id: 'class-2',
      name: 'Wizard',
      description: 'A master of arcane magic who studies ancient tomes and practices the mystic arts. Wizards are weak in combat but wield powerful spells.',
      prime_requisites: 'Intelligence',
      hit_die: 'd4',
      allowed_alignments: 'Any',
      allowed_races: 'Human, Elf, Half-Elf',
      source_book: 'PHB',
      source_page: 29
    },
    {
      id: 'class-3',
      name: 'Cleric',
      description: 'A divine spellcaster who serves a deity and channels divine magic. Clerics combine combat ability with healing and protective magic.',
      prime_requisites: 'Wisdom',
      hit_die: 'd8',
      allowed_alignments: 'Any',
      allowed_races: 'Human, Elf, Dwarf, Half-Elf',
      source_book: 'PHB',
      source_page: 33
    },
    {
      id: 'class-4',
      name: 'Thief',
      description: 'A rogue skilled in stealth, picking locks, and finding traps. Thieves excel at surprise and deception rather than direct combat.',
      prime_requisites: 'Dexterity',
      hit_die: 'd6',
      allowed_alignments: 'Any',
      allowed_races: 'All',
      source_book: 'PHB',
      source_page: 38
    }
  ];

  const insertClass = db.prepare(`
    INSERT INTO classes (id, name, description, prime_requisites, hit_die, allowed_alignments, allowed_races, source_book, source_page)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const dndClass of classes) {
    insertClass.run(
      dndClass.id, dndClass.name, dndClass.description, dndClass.prime_requisites,
      dndClass.hit_die, dndClass.allowed_alignments, dndClass.allowed_races,
      dndClass.source_book, dndClass.source_page
    );
  }

  // Seed Items (5 magic items)
  const items = [
    {
      id: 'item-1',
      name: '+1 Longsword',
      type: 'Weapon',
      description: 'A finely crafted longsword with a magical enchantment that provides a +1 bonus to attack and damage rolls.',
      value: '2000 gp',
      weight: '4 lbs',
      source_book: 'DMG',
      source_page: 185
    },
    {
      id: 'item-2',
      name: 'Potion of Healing',
      type: 'Potion',
      description: 'A magical red liquid that restores 2d4+2 hit points when consumed.',
      value: '400 gp',
      weight: '0.5 lbs',
      source_book: 'DMG',
      source_page: 141
    },
    {
      id: 'item-3',
      name: 'Ring of Protection +1',
      type: 'Ring',
      description: 'This ring improves the wearer\'s Armor Class by 1 and grants a +1 bonus to saving throws.',
      value: '5000 gp',
      weight: '0 lbs',
      source_book: 'DMG',
      source_page: 156
    },
    {
      id: 'item-4',
      name: 'Cloak of Elvenkind',
      type: 'Wondrous Item',
      description: 'This cloak grants the wearer a significant bonus to hiding in natural surroundings, making them nearly invisible in forests.',
      value: '6000 gp',
      weight: '1 lb',
      source_book: 'DMG',
      source_page: 160
    },
    {
      id: 'item-5',
      name: 'Bag of Holding',
      type: 'Wondrous Item',
      description: 'This appears to be a common cloth sack, but it opens into an extradimensional space that can hold up to 250 pounds of material.',
      value: '5000 gp',
      weight: '15 lbs',
      source_book: 'DMG',
      source_page: 158
    }
  ];

  const insertItem = db.prepare(`
    INSERT INTO items (id, name, type, description, value, weight, source_book, source_page)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const item of items) {
    insertItem.run(
      item.id, item.name, item.type, item.description,
      item.value, item.weight, item.source_book, item.source_page
    );
  }

  // Seed Rules (3 key rules)
  const rules = [
    {
      id: 'rule-1',
      category: 'Combat',
      title: 'Initiative',
      content: 'At the start of each combat round, each side rolls 1d10 to determine initiative. The side with the higher roll acts first. Individual initiative can be used for more detailed combat.',
      source_book: 'PHB',
      source_page: 94
    },
    {
      id: 'rule-2',
      category: 'Combat',
      title: 'Saving Throws',
      content: 'Saving throws represent a character\'s resistance to special attacks like poison, magic, and breath weapons. Each character class has different saving throw values that improve as they gain levels.',
      source_book: 'PHB',
      source_page: 101
    },
    {
      id: 'rule-3',
      category: 'Magic',
      title: 'Spell Casting',
      content: 'Wizards must memorize spells from their spellbooks each day. Once cast, a spell is forgotten until memorized again. Spell casting requires verbal and somatic components unless noted otherwise.',
      source_book: 'PHB',
      source_page: 85
    }
  ];

  const insertRule = db.prepare(`
    INSERT INTO rules (id, category, title, content, source_book, source_page)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const rule of rules) {
    insertRule.run(
      rule.id, rule.category, rule.title, rule.content,
      rule.source_book, rule.source_page
    );
  }

  console.log('Database seeded successfully!');
  console.log(`- ${spells.length} spells`);
  console.log(`- ${monsters.length} monsters`);
  console.log(`- ${classes.length} classes`);
  console.log(`- ${items.length} items`);
  console.log(`- ${rules.length} rules`);
}
