import type { Answer } from "@/lib/types.ts";
import { mapPoints } from "@/util/map";

const toKey = (x: number, y: number) => y * 100_000 + x;

export const parse = (input: string) => {
  const points = Array.from(
    mapPoints(input.split("\n"))
      .filter(({ item }) => item === "#")
      .map(({ p }) => p),
  );
  const keys = new Set(points.map(({ x, y }) => toKey(x, y)));

  return { points, keys };
};

type Input = ReturnType<typeof parse>;

export const part1 = ({ points, keys }: Input): Answer => {
  let count = 0;

  for (const p of points) {
    for (const q of points) {
      if (p.y !== q.y || p.x <= q.x) continue;

      const xOffset = q.x - p.x;

      if (
        keys.has(toKey(p.x, p.y + xOffset)) &&
        keys.has(toKey(q.x, q.y + xOffset))
      ) {
        count++;
      }
    }
  }

  return count;
};

export const part2 = ({ points, keys }: Input): Answer => {
  let count = 0;

  for (const p of points) {
    for (const q of points) {
      if (p.x <= q.x || p.y < q.y) continue;

      const xOffset = q.x - p.x;
      const yOffset = q.y - p.y;

      if (
        keys.has(toKey(p.x - yOffset, p.y + xOffset)) &&
        keys.has(toKey(q.x - yOffset, q.y + xOffset))
      ) {
        count++;
      }
    }
  }

  return count;
};
