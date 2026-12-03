export function* mapPoints<T>(map: readonly Iterable<T>[]) {
  for (const [y, row] of map.entries()) {
    let x = 0;
    for (const item of row) {
      yield { p: { x, y }, item };
      x++;
    }
  }
}
