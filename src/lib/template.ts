export const dayTemplate = `import type { Answer } from "@/lib/types.ts";

export const parse = (input: string) => input.split("\\n");

type Input = ReturnType<typeof parse>;

export const part1 = (input: Input): Answer => {
  return 0;
};

export const part2 = (input: Input): Answer => {
  return 0;
};
`;
