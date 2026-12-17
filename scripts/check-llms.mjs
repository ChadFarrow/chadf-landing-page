// Checks the built /llms.txt: every link in it must answer 200 with no redirect.
// Run after `npm run build`: `npm run check:llms`. It sends one GET per link and writes nothing.
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const USER_AGENT = `chadf-landing-page/${pkg.version} (+https://chadf.podtards.com)`;

const body = readFileSync(new URL('../.next/server/app/llms.txt.body', import.meta.url), 'utf8');
// A URL in prose can end in sentence punctuation; that is not part of the URL.
const urls = [
  ...new Set([...body.matchAll(/https?:\/\/[^\s)]+/g)].map((m) => m[0].replace(/[.,;:]+$/, ''))),
];

let failed = 0;
for (const url of urls) {
  let status;
  try {
    const res = await fetch(url, {
      redirect: 'manual',
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(20_000),
    });
    status = res.status;
    await res.body?.cancel();
  } catch (err) {
    status = `error: ${err.message}`;
  }
  if (status !== 200) failed++;
  console.log(`${status === 200 ? 'ok  ' : 'FAIL'} ${status} ${url}`);
}
console.log(`${urls.length} links, ${failed} failed`);
process.exit(failed ? 1 : 0);
