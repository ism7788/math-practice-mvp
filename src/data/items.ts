

// src/data/items.ts

export type Item = {
  item_id: string;
  skill_id: string;
  stem: string;
  choices: { key: 'A'|'B'|'C'|'D'; text: string }[];
  correct: 'A'|'B'|'C'|'D';
  hint1: string;
  hint2: string;
  rationale: string;
  difficulty: 'easy'|'medium'|'hard';
};

export const items: Item[] = [
  {
    item_id: "G4-FRAC-EQUIV-001",
    skill_id: "G4-FRAC-EQUIV",
    stem: "Which\\ fraction\\ is \\ equivalent\\ to\\ \\frac{2}{4}?",
    choices: [
      { key:'A', text:'\\frac{1}{2}' },
      { key:'B', text:'\\frac{2}{2}' },
      { key:'C', text:'\\frac{3}{4}' },
      { key:'D', text:'\\frac{1}{4}' },
    ],
    correct: 'A',
    hint1: "Divide top and bottom by 2.",
    hint2: "2 ÷ 2 = 1 and 4 ÷ 2 = 2.",
    rationale: "2/4 simplifies to 1/2.",
    difficulty: 'easy'
  },
  {
    item_id: "G4-FRAC-EQUIV-002",
    skill_id: "G4-FRAC-EQUIV",
    stem: "Which\\ fraction\\ is\\ equivalent\\ to\\ \\frac{3}{6}?",
    choices: [
      { key:'A', text:'\\frac{2}{6}' },
      { key:'B', text:'\\frac{1}{2}' },
      { key:'C', text:'\\frac{3}{4}' },
      { key:'D', text:'\\frac{1}{3}' },
    ],
    correct: 'B',
    hint1: "Divide numerator and denominator by 3.",
    hint2: "3 ÷ 3 = 1 and 6 ÷ 3 = 2.",
    rationale: "3/6 simplifies to 1/2.",
    difficulty: 'easy'
  },
];
