import type { Answer } from "@/lib/types.ts";

export const parse = (input: string) => input.split("\n").join("");

type Input = ReturnType<typeof parse>;

const DIR = {
  "^": [0, -1],
  v: [0, 1],
  ">": [1, 0],
  "<": [-1, 0],
} as const;

export const part1 = (input: Input): Answer => {
  let [x, y] = [0, 0];
  const visited = new Set<string>(["0,0"]);

  for (const c of input) {
    const [dx, dy] = DIR[c as keyof typeof DIR];
    x += dx;
    y += dy;
    visited.add(`${x},${y}`);
  }

  return visited.size;
};

export const part2 = (input: Input): Answer => {
  let [x, y] = [0, 0];
  let [a, b] = [0, 0];
  const visited = new Set<string>(["0,0"]);

  for (let i = 0; i < input.length; i += 2) {
    const [dx, dy] = DIR[input.charAt(i) as keyof typeof DIR];
    const [da, db] = DIR[input.charAt(i + 1) as keyof typeof DIR];
    x += dx;
    y += dy;
    a += da;
    b += db;
    visited.add(`${x},${y}`);
    visited.add(`${a},${b}`);
  }

  return visited.size;
};
