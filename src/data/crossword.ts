// A mini crossword about Yano. Positions were generated so every word interlocks;
// row/col are zero-based on an 11 x 11 grid. Every clue comes from profile.ts / projects.ts.
export type Entry = { answer: string; row: number; col: number; dir: "across" | "down"; clue: string };

export const crossword: { size: number; entries: Entry[] } = {
  size: 11,
  entries: [
    { answer: "VOLLEYBALL", row: 8, col: 1, dir: "across", clue: "SUTD club where Yano served as Vice President" },
    { answer: "BERKELEY", row: 3, col: 3, dir: "down", clue: "UC campus of Yano’s 2024 summer program" },
    { answer: "FIGMA", row: 4, col: 8, dir: "down", clue: "Design tool listed among Yano’s skills" },
    { answer: "KAIRO", row: 5, col: 0, dir: "across", clue: "Yano’s Android app for SUTD campus life" },
    { answer: "CEBU", row: 7, col: 5, dir: "down", clue: "Philippine city where Yano grew up" },
    { answer: "GOLF", row: 4, col: 5, dir: "across", clue: "Interest group where Yano is secretary" },
    { answer: "PYTHON", row: 0, col: 6, dir: "down", clue: "Language behind the Food Security Index model" },
    { answer: "FUJIFILM", row: 2, col: 10, dir: "down", clue: "Where Yano interned in digital transformation" },
    { answer: "SUTD", row: 2, col: 4, dir: "across", clue: "Yano’s university, for short" },
    { answer: "DOCKER", row: 2, col: 0, dir: "down", clue: "Container tool Yano is certified in by Dell" },
  ],
};
