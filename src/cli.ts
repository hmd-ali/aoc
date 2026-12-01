import { join } from "node:path";
import { parseArgs } from "node:util";
import { getInput, inputPath, pad, submit } from "@/lib/aoc.ts";
import { dayTemplate } from "@/lib/template.ts";
import type { DayModule } from "@/lib/types.ts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    year: { type: "string", short: "y" },
    part: { type: "string", short: "p" },
    example: { type: "boolean", short: "e" },
    submit: { type: "boolean", short: "s" },
    force: { type: "boolean", short: "f" },
  },
});

const [command, dayArg] = positionals;
const now = new Date();
const year = Number(values.year ?? now.getFullYear());
const day = Number(dayArg ?? (now.getMonth() === 11 ? now.getDate() : 1));

if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error(`Invalid day: ${dayArg}`);
  process.exit(1);
}

const dayFile = join(import.meta.dir, "days", String(year), `${pad(day)}.ts`);

async function create() {
  const solution = Bun.file(dayFile);
  if (await solution.exists()) {
    console.log(`Exists: ${dayFile}`);
  } else {
    await Bun.write(solution, dayTemplate);
    console.log(`Created: ${dayFile}`);
  }

  const example = Bun.file(inputPath(year, day, true));
  if (!(await example.exists())) await Bun.write(example, "");

  try {
    await getInput(year, day, { force: values.force });
    console.log(`Input ready: ${inputPath(year, day)}`);
  } catch (e) {
    console.warn(`Could not fetch input yet: ${(e as Error).message}`);
  }
}

async function run() {
  if (!(await Bun.file(dayFile).exists())) {
    console.error(
      `No solution at ${dayFile}. Run: bun aoc new ${day} -y ${year}`,
    );
    process.exit(1);
  }
  const mod = (await import(dayFile)) as DayModule;
  const raw = await getInput(year, day, { example: values.example });

  let input: unknown = raw;
  if (mod.parse) {
    const t = performance.now();
    input = mod.parse(raw);
    console.log(`Parse:   ${(performance.now() - t).toFixed(2)}ms`);
  }

  const parts = values.part
    ? [Number(values.part) as 1 | 2]
    : ([1, 2] as const);

  for (const p of parts) {
    const fn = p === 1 ? mod.part1 : mod.part2;
    if (!fn) {
      console.log(`Part ${p}: not implemented`);
      continue;
    }
    const start = performance.now();
    const answer = await fn(input);
    const ms = (performance.now() - start).toFixed(2);
    console.log(`Part ${p}: ${answer}  (${ms}ms)`);

    if (values.submit) {
      if (values.example) {
        console.log("Skipping submit: running on example input");
        continue;
      }
      const res = await submit(year, day, p, answer);
      console.log(`${res.ok ? "Correct" : "Rejected"}: ${res.message}`);
      if (res.ok) continue;
      break; // don't hammer AoC after a wrong answer or a cooldown
    }
  }
}

switch (command) {
  case "new":
    await create();
    break;
  case "input":
    await getInput(year, day, { force: true });
    console.log(`Saved: ${inputPath(year, day)}`);
    break;
  case "run":
    await run();
    break;
  default:
    console.log(`Usage:
  bun aoc new   [day] [-y year] [-f]                 create day file and fetch input
  bun aoc input [day] [-y year]                      (re)download input
  bun aoc run   [day] [-y year] [-p 1|2] [-e] [-s]   run, optionally on example, optionally submit`);
}
