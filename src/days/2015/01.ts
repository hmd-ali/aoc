import type { Answer } from '@/lib/types.ts';

export const parse = (input: string) => input.split('\n')[0];

type Input = ReturnType<typeof parse>;

export const part1 = (input: Input): Answer => {
  // oxlint-disable-next-line typescript/no-misused-spread
  return input.length - [...input].filter((d) => d === ')').length * 2;
};

export const part2 = (input: Input): Answer => {
  const stack: string[] = [];
  for (let i = 0; i < input.length; i++) {
    const c = input.charAt(i);
    if (c === ')') {
      if (stack.length === 0) {
        return i + 1;
      }
      stack.pop();
    } else {
      stack.push(c);
    }
  }

  return -1;
};
