// src/data/skills.ts
export type Skill = {
  skill_id: string;
  grade: number;
  title: string;
  objective: string;
};

export const skills: Skill[] = [
  {
    skill_id: "G4-FRAC-EQUIV",
    grade: 4,
    title: "Equivalent Fractions (Visual)",
    objective: "Recognize and generate equivalent fractions.",
  },
  {
    skill_id: "G3-NUM-PLACEVALUE",
    grade: 3,
    title: "Place Value to 1,000",
    objective: "Read and write numbers to 1,000.",
  },
];
