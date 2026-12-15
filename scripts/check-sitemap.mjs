import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sitemapExclusionReason } from "./sitemap-pages.mjs";

const sitemap = fs.readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const root = fileURLToPath(new URL('../', import.meta.url));
const siteUrl = 'https://realmake-okegawa.github.io/realmake6/';
const errors = [];
if (!urls.length) errors.push('XML sitemap has no URLs');
if (new Set(urls).size !== urls.length) errors.push('XML sitemap contains duplicate URLs');
const textUrls = fs.readFileSync(path.join(root, 'sitemap.txt'), 'utf8').trim().split(/\r?\n/);
if (new Set(textUrls).size !== textUrls.length || textUrls.length !== urls.length || textUrls.some((url) => !urls.includes(url))) errors.push('XML and text sitemap URL sets differ');
for (const url of urls) {
  if (!url.startsWith(siteUrl) || /[?#]/.test(url)) { errors.push(`Invalid sitemap URL: ${url}`); continue; }
  const relative = decodeURIComponent(url.slice(siteUrl.length));
  const file = path.resolve(root, relative + (url.endsWith('/') ? 'index.html' : ''));
  if (!file.startsWith(root) || !fs.existsSync(file)) { errors.push(`Missing local page: ${url}`); continue; }
  const reason = sitemapExclusionReason(fs.readFileSync(file, 'utf8'), url);
  if (reason) errors.push(`${url}: ${reason}`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Local sitemap validation: ${urls.length} canonical, indexable URLs; XML/TXT match.`);
const results = await Promise.all(urls.map(async (url) => {
  try {
    const response = await fetch(url, { method: "HEAD", redirect: "follow" });
    return { url, status: response.status };
  } catch (error) {
    return { url, status: 0, error: error.message };
  }
}));
const failed = results.filter((result) => result.status !== 200);
console.log(`sitemap URLs: ${results.length}; HTTP 200: ${results.length - failed.length}`);
if (failed.length) {
  for (const result of failed) console.error(`${result.status}\t${result.url}${result.error ? `\t${result.error}` : ""}`);
  process.exitCode = 1;
}
