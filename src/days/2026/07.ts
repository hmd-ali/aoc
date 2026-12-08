import type { Answer } from "@/lib/types.ts";

type Point = [number, number];

type Eq =
  | { type: "abs"; x: string; px: number; py: number }
  | { type: "rel"; x: string; dx: number; dy: number; b: string }
  | { type: "mid"; x: string; a: string; b: string };

type Input = ReturnType<typeof parse>;

const ABS = /^(?<x>\w+) is at (?<px>-?\d+),(?<py>-?\d+)$/;
const REL = /^(?<x>\w+) is (?<dx>[+-]\d+),(?<dy>[+-]\d+) from (?<b>\w+)$/;
const MID = /^(?<x>\w+) is between (?<a>\w+) and (?<b>\w+)$/;

export const parse = (input: string): Eq[] =>
  input.split("\n").flatMap((raw): Eq[] => {
    const line = raw.trim();
    {
      const match = ABS.exec(line);
      if (match) {
        const { x, px, py } = match.groups!;
        return [{ type: "abs", x, px: Number(px), py: Number(py) }];
      }
    }

    {
      const match = REL.exec(line);
      if (match) {
        const { x, dx, dy, b } = match.groups!;
        return [{ type: "rel", x, dx: Number(dx), dy: Number(dy), b }];
      }
    }
    {
      const match = MID.exec(line);
      if (match) {
        const { x, a, b } = match.groups!;
        return [{ type: "mid", x, a, b }];
      }
    }
    return [];
  });

const namesOf = (e: Eq): string[] =>
  e.type === "abs" ? [e.x] : e.type === "rel" ? [e.x, e.b] : [e.x, e.a, e.b];

const propagate = (eqs: Eq[], target: string): Map<string, Point> => {
  const pos = new Map<string, Point>();
  let progress = true;

  const set = (name: string, p: Point) => {
    if (!pos.has(name)) {
      pos.set(name, p);
      progress = true;
    }
  };

  while (!pos.has(target) && progress) {
    progress = false;

    for (const e of eqs) {
      switch (e.type) {
        case "abs": {
          set(e.x, [e.px, e.py]);
          break;
        }
        case "rel": {
          const x = pos.get(e.x);
          const b = pos.get(e.b);
          if (b) set(e.x, [b[0] + e.dx, b[1] + e.dy]);
          else if (x) set(e.b, [x[0] - e.dx, x[1] - e.dy]);
          break;
        }
        case "mid": {
          const x = pos.get(e.x);
          const a = pos.get(e.a);
          const b = pos.get(e.b);
          if (a && b) {
            set(e.x, [
              Math.floor((a[0] + b[0]) / 2),
              Math.floor((a[1] + b[1]) / 2),
            ]);
          } else if (x && a) {
            set(e.b, [2 * x[0] - a[0], 2 * x[1] - a[1]]);
          } else if (x && b) {
            set(e.a, [2 * x[0] - b[0], 2 * x[1] - b[1]]);
          }
          break;
        }
      }
    }
  }

  return pos;
};

const solveSystem = (
  eqs: Eq[],
  pos: Map<string, Point>,
  target: string,
): Point => {
  const comp = new Set<string>([target]);
  const used = new Set<Eq>();
  let grew = true;
  while (grew) {
    grew = false;
    for (const e of eqs) {
      if (used.has(e)) continue;
      const unknown = namesOf(e).filter((n) => !pos.has(n));
      if (unknown.some((n) => comp.has(n))) {
        used.add(e);
        unknown.forEach((n) => comp.add(n));
        grew = true;
      }
    }
  }

  const vars = [...comp];
  const n = vars.length;
  const idx = new Map(vars.map((v, i) => [v, i]));

  const rows: number[][] = [];
  for (const e of used) {
    const row = new Array<number>(n + 2).fill(0);
    const add = (name: string, c: number) => {
      const i = idx.get(name);
      if (i !== undefined) {
        row[i] += c;
      } else {
        const p = pos.get(name)!;
        row[n] -= c * p[0];
        row[n + 1] -= c * p[1];
      }
    };

    if (e.type === "abs") {
      add(e.x, 1);
      row[n] += e.px;
      row[n + 1] += e.py;
    } else if (e.type === "rel") {
      add(e.x, 1);
      add(e.b, -1);
      row[n] += e.dx;
      row[n + 1] += e.dy;
    } else {
      add(e.x, 2);
      add(e.a, -1);
      add(e.b, -1);
    }
    rows.push(row);
  }

  const pivotRowOf = new Map<number, number>();
  let rank = 0;
  for (let col = 0; col < n && rank < rows.length; col++) {
    let best = rank;
    for (let r = rank + 1; r < rows.length; r++) {
      if (Math.abs(rows[r][col]) > Math.abs(rows[best][col])) best = r;
    }
    if (Math.abs(rows[best][col]) < 1e-9) continue;

    [rows[rank], rows[best]] = [rows[best], rows[rank]];
    const pivot = rows[rank][col];
    rows[rank] = rows[rank].map((v) => v / pivot);

    for (let r = 0; r < rows.length; r++) {
      if (r === rank) continue;
      const factor = rows[r][col];
      if (Math.abs(factor) < 1e-12) continue;
      rows[r] = rows[r].map((v, i) => v - factor * rows[rank][i]);
    }

    pivotRowOf.set(col, rank);
    rank++;
  }

  const t = idx.get(target)!;
  const r = pivotRowOf.get(t);
  const determined =
    r !== undefined &&
    rows[r].slice(0, n).every((v, i) => i === t || Math.abs(v) < 1e-9);

  if (!determined) {
    throw new Error(`${target} is not uniquely determined by the equations`);
  }

  return [Math.round(rows[r][n]), Math.round(rows[r][n + 1])];
};

const solve = (eqs: Eq[], target: string): Point => {
  const pos = propagate(eqs, target);
  return pos.get(target) ?? solveSystem(eqs, pos, target);
};

export const part1 = (input: Input): Answer => solve(input, "SHOVEL").join(",");

export const part2 = (input: Input): Answer => solve(input, "X").join(",");
