import { join } from "node:path";

const BASE = "https://adventofcode.com";
const CACHE = join(import.meta.dir, "..", "..", "node_modules", "aoc-inputs");

export const pad = (n: number) => String(n).padStart(2, "0");

export const inputPath = (year: number, day: number, example = false) =>
  join(CACHE, String(year), `${pad(day)}${example ? ".example" : ""}.txt`);

function headers(): Record<string, string> {
  const session = process.env.AOC_SESSION;
  if (!session) throw new Error("AOC_SESSION is not set (see .env.example)");
  return {
    cookie: `session=${session}`,
    "user-agent": process.env.AOC_USER_AGENT ?? "aoc ts runner",
  };
}

export async function getInput(
  year: number,
  day: number,
  opts: { force?: boolean; example?: boolean } = {},
): Promise<string> {
  const file = Bun.file(inputPath(year, day, opts.example));
  const cached = await file.exists();

  if (opts.example) {
    if (!cached) throw new Error(`Paste the example input into ${file.name}`);
    return (await file.text()).replace(/\n$/, "");
  }

  if (cached && !opts.force) {
    return (await file.text()).replace(/\n$/, "");
  }

  const res = await fetch(`${BASE}/${year}/day/${day}/input`, {
    headers: headers(),
  });
  if (!res.ok) {
    throw new Error(`Input fetch failed: ${res.status} ${res.statusText}`);
  }
  const text = (await res.text()).replace(/\n$/, "");
  await Bun.write(file, text);
  return text;
}

export async function submit(
  year: number,
  day: number,
  part: 1 | 2,
  answer: string | number | bigint,
): Promise<{ ok: boolean; message: string }> {
  const res = await fetch(`${BASE}/${year}/day/${day}/answer`, {
    method: "POST",
    headers: {
      ...headers(),
      "content-type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ level: String(part), answer: String(answer) }),
  });
  const html = await res.text();
  const message =
    html
      .match(/<article>([\s\S]*?)<\/article>/)?.[1]
      ?.replace(/<[^>]+>/g, "")
      .trim() ?? `HTTP ${res.status}`;
  return { ok: /That's the right answer/.test(message), message };
}
