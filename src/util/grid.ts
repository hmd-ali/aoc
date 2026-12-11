export class Grid<T> {
  private grid: T[][] = [];

  constructor(grid: T[][]) {
    this.grid = structuredClone(grid);
  }

  static fromString<T = string>(str: string, parse?: (char: string) => T): Grid<T> {
    const lines = str.split('\n');
    const newGrid: T[][] = lines.map((line) =>
      Array.from(line).map((char) =>
        parse ? parse(char) : (char as T)
      )
    );
    return new Grid(newGrid);
  }

  static fromArray<T>(array: T[][]): Grid<T> {
    return new Grid(array);
  }

  get(x: number, y: number): T | undefined {
    if (y < 0 || y >= this.grid.length) return undefined;
    if (x < 0 || x >= this.grid[y].length) return undefined;
    return this.grid[y][x];
  }

  set(x: number, y: number, value: T): void {
    if (y < 0 || y >= this.grid.length) return;
    if (x < 0 || x >= this.grid[y].length) return;
    this.grid[y][x] = value;
  }

  getWidth(): number {
    return this.grid.length > 0 ? this.grid[0].length : 0;
  }

  getHeight(): number {
    return this.grid.length;
  }

  forEach(callback: (value: T, x: number, y: number) => void): void {
    for (let y = 0; y < this.getHeight(); y++) {
      for (let x = 0; x < this.getWidth(); x++) {
        callback(this.grid[y][x], x, y);
      }
    }
  }

  map<U>(callback: (value: T, x: number, y: number) => U): Grid<U> {
    const newGrid: U[][] = [];
    for (let y = 0; y < this.getHeight(); y++) {
      const row: U[] = [];
      for (let x = 0; x < this.getWidth(); x++) {
        row.push(callback(this.grid[y][x], x, y));
      }
      newGrid.push(row);
    }
    return new Grid(newGrid);
  }

  neighbors(x: number, y: number) {
    return {
      left: {
        x: x - 1,
        y,
        value: this.get(x - 1, y)
      },
      right: {
        x: x + 1,
        y,
        value: this.get(x + 1, y)
      },
      top: {
        x,
        y: y - 1,
        value: this.get(x, y - 1)
      },
      bottom: {
        x,
        y: y + 1,
        value: this.get(x, y + 1)
      },
      topLeft: {
        x: x - 1,
        y: y - 1,
        value: this.get(x - 1, y - 1)
      },
      topRight: {
        x: x + 1,
        y: y - 1,
        value: this.get(x + 1, y - 1)
      },
      bottomLeft: {
        x: x - 1,
        y: y + 1,
        value: this.get(x - 1, y + 1)
      },
      bottomRight: {
        x: x + 1,
        y: y + 1,
        value: this.get(x + 1, y + 1)
      }
    };
  }

  getRow(y: number): T[] | undefined {
    if (y < 0 || y >= this.grid.length) return undefined;
    return this.grid[y];
  }

  getColumn(x: number): T[] | undefined {
    if (x < 0 || x >= this.getWidth()) return undefined;
    const column: T[] = [];
    for (let y = 0; y < this.getHeight(); y++) {
      column.push(this.grid[y][x]);
    }
    return column;
  }
}
