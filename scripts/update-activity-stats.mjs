import { readFile, writeFile } from "node:fs/promises";

const readme = await readFile("README.md", "utf8");

function readWakaTimeBadge(label) {
  const marker = `![${label}](`;
  const start = readme.indexOf(marker);
  if (start < 0) throw new Error(`Missing WakaTime badge: ${label}`);

  const urlStart = start + marker.length;
  const urlEnd = readme.indexOf(")", urlStart);
  if (urlEnd < 0) throw new Error(`Invalid WakaTime badge: ${label}`);

  const path = decodeURIComponent(new URL(readme.slice(urlStart, urlEnd)).pathname);
  const badgeStart = path.lastIndexOf("/badge/");
  if (badgeStart < 0) throw new Error(`Invalid WakaTime badge URL: ${label}`);

  const badge = path.slice(badgeStart + 7);
  const prefix = `${label}-`;
  const valueEnd = badge.lastIndexOf("-");
  if (!badge.startsWith(prefix) || valueEnd <= prefix.length) {
    throw new Error(`Invalid WakaTime badge value: ${label}`);
  }

  const value = badge.slice(prefix.length, valueEnd);
  if (!/^[0-9,]+(?:\s+(?:days?|hrs?|mins?|secs?))?(?:\s+[0-9,]+\s+(?:hrs?|mins?|secs?))?(?:\s+[0-9,]+\s+(?:mins?|secs?))?$/i.test(value)) {
    throw new Error(`Unexpected WakaTime badge value: ${label}`);
  }
  return value;
}

const updated = readme.match(/Last Updated on (\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2}) UTC/);
if (!updated) throw new Error("WakaTime update timestamp missing from README");
const wakaUpdated = new Date(Date.UTC(
  Number(updated[3]),
  Number(updated[2]) - 1,
  Number(updated[1]),
  Number(updated[4]),
  Number(updated[5]),
  Number(updated[6])
));
if (Number.isNaN(wakaUpdated.getTime())) throw new Error("Invalid WakaTime update timestamp");

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "wendreof-profile-stats"
};
if (process.env.GH_TOKEN) headers.Authorization = `Bearer ${process.env.GH_TOKEN}`;

const response = await fetch("https://api.github.com/users/wendreof", {
  headers,
  signal: AbortSignal.timeout(10000)
});
if (!response.ok) throw new Error(`GitHub profile request failed with HTTP ${response.status}`);
const profile = await response.json();
if (profile.login !== "wendreof") throw new Error("GitHub profile response did not match the requested account");
if (!Number.isSafeInteger(profile.public_repos) || !Number.isSafeInteger(profile.followers)) {
  throw new Error("GitHub profile response is missing public stats");
}

const stats = {
  wakatime: {
    codeTime: readWakaTimeBadge("Code Time"),
    aiCodeTime: readWakaTimeBadge("AI Code Time"),
    updatedAt: wakaUpdated.toISOString()
  },
  github: {
    publicRepos: profile.public_repos,
    followers: profile.followers,
    updatedAt: new Date().toISOString()
  }
};

await writeFile("activity-stats.json", `${JSON.stringify(stats, null, 2)}\n`, "utf8");
console.log("Updated activity-stats.json with WakaTime and public GitHub stats.");
