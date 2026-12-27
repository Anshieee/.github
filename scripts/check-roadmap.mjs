// Read-only. Run with Node 22+ and a GitHub CLI login with access to the board.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const gh = (...args) => JSON.parse(execFileSync("gh", args, {
  encoding: "utf8", maxBuffer: 32 * 1024 * 1024,
}));
const pages = query => gh("api", "graphql", "--paginate", "--slurp", "-f", `query=${query}`);
const roadmap = readFileSync(new URL("../ROADMAP.md", import.meta.url), "utf8");
const org = `organization(login:"ipto-ai")`;
const repos = pages(`query($endCursor:String) { ${org} {
  repositories(first:25, after:$endCursor, privacy:PUBLIC) {
    pageInfo {hasNextPage endCursor}
    nodes {name url projectsV2(first:100){nodes{id}}
      readme:object(expression:"HEAD:README.md"){... on Blob {text}}
      profile:object(expression:"HEAD:profile/README.md"){... on Blob {text}}
    }
  }
}}`).flatMap(p => p.data.organization.repositories.nodes);
const project = pages(`query($endCursor:String) { ${org} {
  projectV2(number:1) {id items(first:100,after:$endCursor) {
    pageInfo {hasNextPage endCursor}
    nodes {content {... on Issue {url}}
      horizon:fieldValueByName(name:"Horizon"){... on ProjectV2ItemFieldSingleSelectValue {name}}
      status:fieldValueByName(name:"Status"){... on ProjectV2ItemFieldSingleSelectValue {name}}
    }
  }}
}}`).map(p => p.data.organization.projectV2);
const entries = new Map(project.flatMap(p => p.items.nodes)
  .filter(i => i.content?.url).map(i => [i.content.url, i]));
if (!repos.length || !entries.size) throw Error("No public repositories or project issues returned");
let count = 0;
for (const r of repos) {
  const problems = [];
  if (!r.projectsV2.nodes.some(p => p.id === project[0].id)) problems.push("repository link");
  if (!roadmap.includes(`${r.url}/issues/`)) problems.push("roadmap ticket");
  const readme = r.name === ".github" ? r.profile : r.readme;
  if (!readme?.text.includes("https://github.com/ipto-ai/.github/blob/main/ROADMAP.md"))
    problems.push("README link");
  const issues = pages(`query($endCursor:String) {
    repository(owner:"ipto-ai",name:${JSON.stringify(r.name)}) {
      issues(first:100,states:OPEN,after:$endCursor) {
        pageInfo {hasNextPage endCursor}
        nodes {number url}
      }
    }
  }`).flatMap(p => p.data.repository.issues.nodes);
  for (const issue of issues) {
    const item = entries.get(issue.url);
    if (!item) problems.push(`#${issue.number} missing`);
    else if (!["Now", "Next", "Later"].includes(item.horizon?.name) ||
      !item.status?.name || item.status.name === "Done")
      problems.push(`#${issue.number} check Horizon/Status`);
  }
  count += issues.length;
  console.log(`${r.name} (${issues.length} open): ${problems.join(", ") || "OK"}`);
  if (problems.length) process.exitCode = 1;
}
console.log(`${repos.length} repositories, ${count} open issues, ${entries.size} issues on the board including closed work`);
