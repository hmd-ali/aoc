import type { Answer } from "@/lib/types.ts";

export const parse = (input: string) => input.split("\n").join("");

type Input = ReturnType<typeof parse>;

const mine = (key: string, zeros: number): number => {
  const fullBytes = zeros >> 1;
  const halfByte = zeros & 1;

  for (let n = 1; ; n++) {
    const hash = new Bun.CryptoHasher("md5").update(key + n).digest();

    let ok = true;
    for (let i = 0; i < fullBytes; i++) {
      if (hash[i] !== 0) {
        ok = false;
        break;
      }
    }
    if (ok && (!halfByte || hash[fullBytes]! >> 4 === 0)) return n;
  }
};

export const part1 = (input: Input): Answer => mine(input, 5);

export const part2 = (input: Input): Answer => mine(input, 6);
