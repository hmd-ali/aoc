import type { Answer } from "@/lib/types.ts";
import { Grid } from "@/util/grid";

export const parse = (input: string) =>
  input
    .split("\n\n")
    .map((line) =>
      Grid.fromArray(line.split("\n").map((row) => Array.from(row))),
    );

type Input = ReturnType<typeof parse>;

const shortestPath = (
  grid: Grid<string>,
  startX: number,
  startY: number,
): number => {
  const queue = [{ x: startX, y: startY, steps: 0 }];
  const visited = new Set([`${startX},${startY}`]);

  for (const { x, y, steps } of queue) {
    if (grid.get(x, y) === "S") return steps;

    const { left, right, top, bottom } = grid.neighbors(x, y);
    for (const next of [left, right, top, bottom]) {
      const key = `${next.x},${next.y}`;
      if (next.value === undefined || next.value === "#" || visited.has(key))
        continue;
      visited.add(key);
      queue.push({ x: next.x, y: next.y, steps: steps + 1 });
    }
  }

  return -1;
};

export const part1 = (input: Input): Answer => {
  let product = 1;
  for (const grid of input) {
    let regionTotal = 0;
    grid.forEach((value, x, y) => {
      if (value !== "@") return;
      const steps = shortestPath(grid, x, y);
      if (steps === -1) throw new Error(`No path to S from (${x},${y})`);
      regionTotal += steps;
    });
    product *= regionTotal;
  }
  return product;
};

export const part2 = (input: Input): Answer => {
  return 0;
};
