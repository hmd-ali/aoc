import type { Answer } from '@/lib/types.ts';

const PATTERN = 'roygbv';
export const parse = (input: string) =>
  [...input].map((c) => PATTERN.indexOf(c));

type Input = ReturnType<typeof parse>;

export const part1 = (input: Input): Answer =>
  (input.at(-1) ?? 0) +
  6 * input.filter((c, i) => c <= (input[i - 1] ?? 0)).length;

export const part2 = (input: Input): Answer =>
  6 * input.length - input.reduce((max, c) => Math.max(max, (6 - c) % 6), 0);
