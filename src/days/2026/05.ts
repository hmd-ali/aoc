import type { Answer } from "@/lib/types.ts";

export const parse = (input: string) => input.split("\n").join("").split(" ");

const REGEX = {
  BACKSPACE: /\[bksp\]/,
  OCTAL: /\[oct\]/,
  APPEND: /\[(\d)\]/,
  MULT: /\[\*(\d)\]/,
  DIV: /\[\/(\d)\]/,
  REPLACE: /\[(\d)->(\d)\]/,
} as const;

type ButtonKey = keyof typeof REGEX;
type Instruction = (n: number) => number;
type ButtonHandler = (button: string) => Instruction;

const handleButton: ButtonHandler = (button) => {
  const entries = Object.entries(REGEX) as [ButtonKey, RegExp][];

  for (const [key, regex] of entries) {
    const match = regex.exec(button);
    if (!match) continue;

    const [, first, second] = match;

    switch (key) {
      case "BACKSPACE":
        return (n) => Math.floor(n / 10);
      case "OCTAL":
        return (n) => parseInt(n.toString(8), 10);
      case "APPEND":
        return (n) => Number(`${n}${first}`);
      case "MULT":
        return (n) => n * Number(first);
      case "DIV":
        return (n) => Math.floor(n / Number(first));
      case "REPLACE":
        return (n) => Number(String(n).replaceAll(first, second));
    }
  }

  throw new Error(`Invalid Puzzle Input: ${button}`);
};

const solve1 = (
  n: number,
  instructions: Instruction[],
  level = 0,
  seen: Set<number>,
) => {
  for (const instruction of instructions) {
    const newN = instruction(n);
    seen.add(newN);
    if (level === 2) {
      continue;
    }
    solve1(newN, instructions, level + 1, seen);
  }
};

const solve2 = (instructions: Instruction[], seen: Set<number>) => {
  const queue = [0];
  while (queue.length !== 0) {
    const n = queue.pop()!;
    for (const instruction of instructions) {
      const newN = instruction(n);
      if (newN < 10_000 && !seen.has(newN)) {
        seen.add(newN);
        queue.push(newN);
      }
    }
  }
};

type Input = ReturnType<typeof parse>;

export const part1 = (input: Input): Answer => {
  const seen = new Set<number>();
  solve1(0, input.map(handleButton), 0, seen);
  return seen.values().reduce((total, n) => n + total, 0);
};

export const part2 = (input: Input): Answer => {
  const seen = new Set<number>();
  solve2(input.map(handleButton), seen);
  return seen.values().reduce((total, n) => n + total, 0);
};
