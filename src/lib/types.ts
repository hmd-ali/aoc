export type Answer = string | number | bigint;
export type Solution<T = string> = (input: T) => Answer | Promise<Answer>;

export interface DayModule<T = unknown> {
  parse?: (raw: string) => T;
  part1?: Solution<T>;
  part2?: Solution<T>;
}
