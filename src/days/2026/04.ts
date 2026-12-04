import type { Answer } from "@/lib/types.ts";

export const parse = (input: string) => input.split("\n");

type Input = ReturnType<typeof parse>;

const getMinInstructions = (barcode: string) => {
  next: for (let i = 1; i <= barcode.length; i++) {
    for (let j = 0; j < i; j++) {
      let possible: string | null = null;
      for (let k = j; k < barcode.length; k += i) {
        if (barcode[k] === "?") {
          continue;
        }
        if (possible === null) {
          possible = barcode[k];
        } else if (possible !== barcode[k]) {
          continue next;
        }
      }
    }
    return i;
  }

  return barcode.length;
};

export const part1 = (input: Input): Answer =>
  input.reduce((total, barcode) => getMinInstructions(barcode) + total, 0);

export const part2 = (input: Input): Answer =>
  getMinInstructions(input.join(""));
