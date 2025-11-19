import type { Spell, Monster, DndClass, Item, Rule, RichContent } from '../types';

export function formatSpellCard(spell: Spell): RichContent {
  const formatted = `**${spell.name}**

*${spell.level}${getOrdinalSuffix(spell.level)} level ${spell.school}*

**Components:** ${spell.components}
**Range:** ${spell.range}
**Duration:** ${spell.duration}
**Casting Time:** ${spell.casting_time}
**Area of Effect:** ${spell.area_of_effect}
**Saving Throw:** ${spell.saving_throw}

${spell.description}`;

  return {
    type: 'spell',
    data: spell,
    formatted,
  };
}

export function formatMonsterStatBlock(monster: Monster): RichContent {
  const formatted = `**${monster.name}**

**Frequency:** ${monster.frequency}
**No. Appearing:** ${monster.no_appearing}
**Armor Class:** ${monster.armor_class}
**Move:** ${monster.move}
**Hit Dice:** ${monster.hit_dice}
**Attacks:** ${monster.attacks}
**Damage:** ${monster.damage}${monster.special_attacks ? `
**Special Attacks:** ${monster.special_attacks}` : ''}${monster.special_defenses ? `
**Special Defenses:** ${monster.special_defenses}` : ''}${monster.magic_resistance ? `
**Magic Resistance:** ${monster.magic_resistance}` : ''}
**Intelligence:** ${monster.intelligence}
**Alignment:** ${monster.alignment}
**Size:** ${monster.size}
**Morale:** ${monster.morale}
**XP Value:** ${monster.xp_value}

${monster.description}`;

  return {
    type: 'monster',
    data: monster,
    formatted,
  };
}

export function formatClassInfo(dndClass: DndClass): RichContent {
  const formatted = `**${dndClass.name}**

**Prime Requisites:** ${dndClass.prime_requisites}
**Hit Die:** ${dndClass.hit_die}
**Allowed Alignments:** ${dndClass.allowed_alignments}
**Allowed Races:** ${dndClass.allowed_races}

${dndClass.description}`;

  return {
    type: 'class',
    data: dndClass,
    formatted,
  };
}

export function formatItemCard(item: Item): RichContent {
  const formatted = `**${item.name}**

*${item.type}*

${item.description}

**Value:** ${item.value}
**Weight:** ${item.weight}`;

  return {
    type: 'item',
    data: item,
    formatted,
  };
}

export function formatRuleText(rule: Rule): RichContent {
  const formatted = `**${rule.title}**

*${rule.category}*

${rule.content}`;

  return {
    type: 'rule',
    data: rule,
    formatted,
  };
}

function getOrdinalSuffix(num: number): string {
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) return 'st';
  if (j === 2 && k !== 12) return 'nd';
  if (j === 3 && k !== 13) return 'rd';
  return 'th';
}
