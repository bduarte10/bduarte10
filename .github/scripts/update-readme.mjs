// Updates the "receipts" block in README.md with live numbers from the GitHub API.
// Counts this year's public commits by the user that carry an AI co-author trailer.
import { readFile, writeFile } from "node:fs/promises";

const USER = process.env.GH_USER || "bduarte10";
const TOKEN = process.env.GITHUB_TOKEN;
const README = process.env.README_PATH || "README.md";
const YEAR = new Date().getUTCFullYear();

// Trailers that AI coding tools add to commit messages. Add more as you adopt new tools.
const AGENT_TRAILERS = [
  "Co-Authored-By: Claude",
  "Co-authored-by: Copilot",
  "Co-authored-by: Cursor",
  "Co-authored-by: Codex",
  "Co-authored-by: Gemini",
];

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`${res.status} on ${path}: ${await res.text()}`);
  return res.json();
}

async function countCommits(extra = "") {
  const q = `author:${USER} author-date:>=${YEAR}-01-01 ${extra}`.trim();
  const data = await gh(`/search/commits?per_page=1&q=${encodeURIComponent(q)}`);
  return data.total_count ?? 0;
}

export async function collect() {
  const total = await countCommits();
  let agent = 0;
  for (const trailer of AGENT_TRAILERS) {
    agent += await countCommits(`"${trailer}"`);
  }
  agent = Math.min(agent, total);
  const share = total ? Math.round((agent / total) * 100) : 0;

  const repos = await gh(`/users/${USER}/repos?sort=pushed&per_page=20&type=owner`);
  const current = repos.find((r) => !r.fork && !r.archived && r.name !== USER);

  return { total, agent, share, current };
}

export function render({ total, agent, share, current }, now = new Date()) {
  const shipping = current
    ? `[${current.name}](${current.html_url})${current.description ? ` · ${current.description}` : ""}`
    : "something secret";
  const date = now.toISOString().slice(0, 10);
  return [
    "<!-- AGENT-STATS:START -->",
    "| | |",
    "|---|---|",
    `| 🤖 Commits co-authored with AI agents in ${YEAR} | **${agent}** |`,
    `| 📈 Share of my ${total} public commits this year | **${share}%** |`,
    `| 🔨 Currently shipping | ${shipping} |`,
    "",
    `<sub>Auto-updated by a GitHub Action. Last run: ${date}</sub>`,
    "<!-- AGENT-STATS:END -->",
  ].join("\n");
}

export function inject(readme, block) {
  const re = /<!-- AGENT-STATS:START -->[\s\S]*?<!-- AGENT-STATS:END -->/;
  if (!re.test(readme)) throw new Error("AGENT-STATS markers not found in README");
  return readme.replace(re, block);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const stats = await collect();
  const before = await readFile(README, "utf8");
  const after = inject(before, render(stats));
  if (after !== before) {
    await writeFile(README, after);
    console.log("README updated", stats.agent, stats.total, stats.current?.name);
  } else {
    console.log("No changes");
  }
}
