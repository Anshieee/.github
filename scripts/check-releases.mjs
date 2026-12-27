// Run with Node 22+ and an authenticated GitHub CLI. Read-only.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const directory = readFileSync(new URL("../RELEASES.md", import.meta.url), "utf8");
const query = `query($endCursor: String) {
  organization(login: "ipto-ai") {
    repositories(first: 25, after: $endCursor, privacy: PUBLIC) {
      pageInfo { hasNextPage endCursor }
      nodes {
        name url
        log: object(expression: "HEAD:CHANGELOG.md") { ... on Blob { text } }
        plan: object(expression: "HEAD:RELEASES.md") { ... on Blob { text } }
        releases(first: 25, orderBy: {field: CREATED_AT, direction: DESC}) {
          nodes { tagName isDraft publishedAt }
        }
        milestones(first: 50, states: OPEN) {
          nodes { number title issues(first: 1) { totalCount } }
        }
      }
    }
  }
}`;
const pages = JSON.parse(execFileSync("gh", [
  "api", "graphql", "--paginate", "--slurp", "-f", `query=${query}`,
], { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }));
const repos = pages.flatMap(p => p.data.organization.repositories.nodes);
if (!repos.length) throw Error("No public projects returned");
for (const repo of repos) {
  const row = directory.split("\n").find(line => line.startsWith(`| [${repo.name}](`)) ?? "";
  const problems = [];
  const releases = repo.releases.nodes.filter(r => !r.isDraft && r.publishedAt)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const link = tag => `${repo.url}/releases/tag/${tag}`;
  if (!releases.length || !row.includes(link(releases[0].tagName) + ")")) problems.push("published version");
  for (const { tagName } of releases) {
    if (!repo.log?.text?.includes(link(tagName) + ")")) problems.push(`changelog ${tagName}`);
  }
  const planned = repo.milestones.nodes.filter(m => /^v\d+\./.test(m.title));
  if (planned.length < 2) problems.push("next two milestones");
  for (const { number, title, issues } of planned) {
    const entry = `[${title}](${repo.url}/milestone/${number})`;
    if (!row.includes(entry) || !repo.plan?.text?.includes(entry)) problems.push(`plan ${title}`);
    if (!issues.totalCount) problems.push(`empty ${title}`);
  }
  console.log(`${repo.name}: ${problems.join(", ") || "OK"}`);
  if (problems.length) process.exitCode = 1;
}
