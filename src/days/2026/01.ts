import type { Answer } from "@/lib/types.ts";

export const parse = (input: string) => input.split("\n").map(Number);

type Input = ReturnType<typeof parse>;

export const part1 = (input: Input): Answer => {
  return [
    ...input.reduce((acc, n) => {
      acc.set(n, (acc.get(n) ?? 0) + 1);
      return acc;
    }, new Map<number, number>()),
  ]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([n]) => n)
    .reduce((t, n) => t * n, 1);
};

export const part2 = (input: Input): Answer => {
  return [
    ...input.reduce((acc, n) => {
      acc.set(n, (acc.get(n) ?? 0) + 1);
      return acc;
    }, new Map<number, number>()),
  ]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([n]) => n)
    .reduce((t, n) => t * n, 1);
};
