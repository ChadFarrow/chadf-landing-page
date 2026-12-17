// /llms.txt: the site's guide for AI assistants (llmstxt.org format).
// The build prerenders it from the same data as the page, so it cannot drift from the page.
// An app's own llms.txt is linked through its `llmsTxt` field in data/, and its llms-full.txt
// through `llmsFullTxt`.
import { siteDescription, siteName, siteUrl, profileLinks } from '@/data/site';
import { projectSections, type Project } from '@/data/projects';
import { coHostShows, guestAppearances, type PodcastAppearance } from '@/data/podcasts';

export const dynamic = 'force-static';

// Bot and bridge cards describe services that may not run now, so the guide leaves them out
// rather than state their "real-time" text as a current fact.
const LEFT_OUT_BADGES = new Set<Project['badge']>(['bot', 'bridge']);

function guideLink(llmsTxt?: string, llmsFullTxt?: string): string {
  if (!llmsTxt) return '';
  const full = llmsFullTxt ? `; all its text in one file: [llms-full.txt](${llmsFullTxt})` : '';
  return ` Guide for AI assistants: [llms.txt](${llmsTxt})${full}`;
}

function projectLine(p: Project): string {
  return `- [${p.name}](${p.url}): ${p.description}${guideLink(p.llmsTxt, p.llmsFullTxt)}`;
}

function showLine(s: PodcastAppearance): string {
  return `- [${s.showName}](${s.url}): ${s.episode}.${guideLink(s.llmsTxt)}`;
}

function guestLine(g: PodcastAppearance): string {
  return `- ${g.showName}: ${g.episode}${g.date ? ` (${g.date})` : ''}`;
}

function buildLlmsTxt(): string {
  const coHosts = coHostShows.map((s) => s.showName).join(' and ');

  const sections = projectSections
    .map((section) => ({
      title: section.title,
      projects: section.projects.filter((p) => !LEFT_OUT_BADGES.has(p.badge)),
    }))
    .filter((section) => section.projects.length > 0)
    .map((section) => [`## ${section.title}`, '', ...section.projects.map(projectLine)].join('\n'));

  return [
    `# ${siteName}`,
    '',
    `> ${siteName}: ${siteDescription} ${siteName} co-hosts ${coHosts}.`,
    '',
    `This is the guide for AI assistants to ${siteUrl}, a one-page personal landing page. The build makes this file from the same data as the page. The page has no sign-in, no API and no payments: it links to the apps, the shows and the profiles below. To act in an app, read that app's own llms.txt first when the list names one.`,
    '',
    'Rules for an agent in the linked apps (they use Nostr and Lightning):',
    '',
    '- Never ask for, store or type a private key (`nsec`). Ask the person\'s signer (NIP-07 or NIP-46) to sign.',
    '- Never send a boost, zap or payment without the person\'s approval, inside a limit they set.',
    '',
    ...sections.flatMap((s) => [s, '']),
    `## Podcasts ${siteName} co-hosts`,
    '',
    ...coHostShows.map(showLine),
    '',
    '## Profiles',
    '',
    `- [GitHub](${profileLinks.github}): public code.`,
    `- [Nostr](${profileLinks.nostr}): Nostr profile.`,
    `- [Mastodon](${profileLinks.mastodon}): Mastodon account.`,
    '',
    '## Optional',
    '',
    'Guest appearances, newest first. The page links each episode on pod.link, which refuses automated fetches; find an episode in the show\'s own RSS feed instead.',
    '',
    ...guestAppearances.map(guestLine),
    '',
  ].join('\n');
}

export function GET(): Response {
  return new Response(buildLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
