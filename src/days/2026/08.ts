import type { Answer } from "@/lib/types.ts";

export const parse = (input: string) =>
  input.split("\n").map((line) => line.split(": ")[1]);

type Input = ReturnType<typeof parse>;

const getNthLetter = (input: string, n: number): string => {
  while (n >= input.length) {
    const k = n - input.length;
    const i = Math.floor((Math.sqrt(8 * k + 1) + 1) / 2);
    const j = k - (i * (i - 1)) / 2;
    const b = i - 1;
    n = 2 * b - j;
  }
  return input[n];
};

const solve = (seed: string, start: number, len: number) => {
  let result = "";
  for (let p = start; p < start + len; p++) {
    result += getNthLetter(seed, p);
  }
  return result;
};

export const part1 = (input: Input): Answer => {
  const [seed, start, len] = [input[0], Number(input[1]) - 1, Number(input[2])];
  return solve(seed, start, len);
};

export const part2 = (input: Input): Answer => {
  const [seed, start, len] = [input[0], Number(input[1]) - 1, Number(input[2])];
  return solve(seed, start + 100000000000000, len);
};
