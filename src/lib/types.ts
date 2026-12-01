export type Answer = string | number | bigint;
export type Solution = (input: string) => Answer | Promise<Answer>;

export type DayModule = {
  part1?: Solution;
  part2?: Solution;
};
