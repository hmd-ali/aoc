import type { Answer } from "@/lib/types.ts";

export const parse = (input: string) =>
  input.split("\n").map((line) =>
    line
      .split("x")
      .map(Number)
      .sort((a, b) => a - b),
  );

type Input = ReturnType<typeof parse>;

export const part1 = (input: Input): Answer => {
  return input.reduce(
    (total, [w, h, l]) => total + w * h + 2 * l * w + 2 * w * h + 2 * h * l,
    0,
  );
};

export const part2 = (input: Input): Answer => {
  return input.reduce((total, [w, h, l]) => total + 2 * (w + h) + w * h * l, 0);
};
