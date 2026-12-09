import type { Answer } from '@/lib/types.ts';

export const parse = (input: string) => input.split('\n').map(parseConnection);

type Input = ReturnType<typeof parse>;
type Graph = Map<string, Set<string>>;

const parseConnection = (connection: string): [string, string[]] => {
  const [left, right] = connection.split('-');
  return [left, right.split(',')];
};

const buildGraph = (input: Input): Graph => {
  const graph: Graph = new Map();

  const link = (a: string, b: string) => {
    if (!graph.has(a)) {
      graph.set(a, new Set());
    }
    graph.get(a)!.add(b);
  };

  input.forEach(([left, right]) => {
    right.forEach((light) => {
      link(left, light);
      link(light, left);
    });
  });

  return graph;
};

const bfs = (graph: Graph, start: string): Map<string, number> => {
  const dist = new Map<string, number>([[start, 0]]);
  const queue = [start];

  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    for (const next of graph.get(node)!) {
      if (!dist.has(next)) {
        dist.set(next, dist.get(node)! + 1);
        queue.push(next);
      }
    }
  }

  return dist;
};

export const layout = (input: Input) => {
  const graph = buildGraph(input);
  const n = Math.sqrt(graph.size);

  const corners = [...graph.keys()].filter((id) => graph.get(id)!.size === 2);
  const a = corners[0];
  const distA = bfs(graph, a);

  // Opposite corner to A is 2 * (n-1) steps away, adjacent ones are n - 1
  const b = corners.find((id) => distA.get(id) === n - 1)!;
  const distB = bfs(graph, b);

  const positions = new Map<string, [number, number]>();
  const grid: string[][] = Array.from({ length: n }, () => []);

  for (const id of graph.keys()) {
    // dA = x + y distance from point A(0,0) to point (x,y)
    // dB = (n - 1 - x) + y // distance from point B(n-1, 0) to point (x,y)
    // dA - dB = 2x - (n - 1)
    // x = (dA - dB + n - 1) / 2
    // y = dA - x
    const dA = distA.get(id)!;
    const dB = distB.get(id)!;
    const x = (dA - dB + n - 1) / 2;
    const y = dA - x;
    positions.set(id, [x, y]);
    grid[y][x] = id;
  }

  return { grid, positions };
};

export const part1 = (input: Input): Answer => {
  const { grid } = layout(input);
  const center = (grid.length - 1) / 2;
  return grid[center][center];
};

type Point = [number, number];

const TARGETS: Record<string, Point> = {
  '1': [47, 30],
  '2': [29, 59],
  '3': [56, 35],
};

// 8 possible ways to flip and rotate a grid
const transforms: ((p: Point) => Point)[] = [];
for (const swap of [false, true]) {
  for (const sx of [1, -1]) {
    for (const sy of [1, -1]) {
      transforms.push(([x, y]) => {
        const [a, b] = swap ? [y, x] : [x, y];
        return [a * sx, b * sy];
      });
    }
  }
}

export const part2 = (input: Input): Answer => {
  const { positions } = layout(input);

  for (const transform of transforms) {
    const [tx, ty] = transform(positions.get('1')!);
    const dx = TARGETS['1'][0] - tx;
    const dy = TARGETS['1'][1] - ty;

    const place = (id: string): Point => {
      const [x, y] = transform(positions.get(id)!);
      return [x + dx, y + dy];
    };

    const matches = ['2', '3'].every((id) => {
      const [x, y] = place(id);
      return x === TARGETS[id][0] && y === TARGETS[id][1];
    });

    if (matches) {
      const [x, y] = place('2026');
      return `${x},${y}`;
    }
  }

  throw new Error('No orientation matches lights 1, 2 and 3');
};
