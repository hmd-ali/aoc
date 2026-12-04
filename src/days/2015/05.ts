import type { Answer } from "@/lib/types.ts";

export const parse = (input: string) => input.split("\n");

type Input = ReturnType<typeof parse>;

export const part1 = (input: Input): Answer => {
  const VOWEL_REGEX = /[aeiou]/;
  const DISALLOWED_REGEX = /ab|cd|pq|xy/;

  const isNice = (string: string) => {
    let vowels = 0;
    let doubleLetter = false;

    if (DISALLOWED_REGEX.test(string)) {
      return false;
    }

    if (VOWEL_REGEX.test(string[0])) {
      ++vowels;
    }
    for (let i = 1; i < string.length; i++) {
      if (VOWEL_REGEX.test(string[i])) {
        ++vowels;
      }

      if (string[i] === string[i - 1]) {
        doubleLetter = true;
      }
    }

    return vowels >= 3 && doubleLetter;
  };

  return input.reduce((total, string) => total + (isNice(string) ? 1 : 0), 0);
};

export const part2 = (input: Input): Answer => {
  const PAIR_REGEX = /(..).*\1/i;
  const REPEATING_LETTER_REGEX = /.*(.).\1/;

  const isNice = (string: string) =>
    PAIR_REGEX.test(string) && REPEATING_LETTER_REGEX.test(string);

  return input.reduce((total, string) => total + (isNice(string) ? 1 : 0), 0);
};
