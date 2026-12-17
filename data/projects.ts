export type BadgeType = 'app' | 'template' | 'bot' | 'bridge' | 'starter' | 'reference';

export interface Project {
  name: string;
  description: string;
  url: string;
  github?: string;
  zapstore?: string;
  icon: string;
  image?: string;
  badge?: BadgeType;
  /** The app's own guide for AI assistants. Set it only when the URL answers 200. /llms.txt links it. */
  llmsTxt?: string;
  /** The app's llms-full.txt (all its text in one file), if it has one. Set it only when the URL answers 200. */
  llmsFullTxt?: string;
}

export interface ProjectSection {
  title: string;
  projects: Project[];
}

export const projectSections: ProjectSection[] = [
  {
    title: 'Apps',
    projects: [
      {
        name: 'StableKraft',
        description: 'Music discovery & streaming from podcast feeds with V4V Lightning payments, Nostr auth, and curated playlists.',
        url: 'https://stablekraft.app',
        llmsTxt: 'https://stablekraft.app/llms.txt',
        github: 'https://github.com/ChadFarrow/stablekraft-app',
        zapstore: 'https://zapstore.dev/apps/app.stablekraft',
        icon: '🎵',
        image: '/logos/stablekraft.webp',
        badge: 'app',
      },
      {
        name: 'ITDV-Lightning',
        description: 'Lightning-powered V4V music platform showcasing DoerfelVerse artists. Auto-boost, boostagrams, and Nostr integration.',
        url: 'https://itdv.podtards.com',
        github: 'https://github.com/ChadFarrow/ITDV-Lightning',
        icon: '⚡',
        image: '/logos/itdv.jpg',
        badge: 'app',
      },
      {
        name: 'MSP 2.0',
        description: 'Music Side Project Studio - RSS feed editor for creating Podcasting 2.0 music albums and publisher catalogs with V4V support.',
        url: 'https://musicsideproject.com',
        llmsTxt: 'https://musicsideproject.com/llms.txt',
        github: 'https://github.com/ChadFarrow/MSP-2.0',
        icon: '🎚️',
        image: '/logos/msp.png',
        badge: 'app',
      },
      {
        name: 'BoostMeBitch',
        description: 'Podcast boost station for Podcasting 2.0 shows. Search, listen, and boost over Lightning with Nostr sign-in, value splits, and boost notes.',
        url: 'https://www.boostmebitch.com',
        llmsTxt: 'https://www.boostmebitch.com/llms.txt',
        github: 'https://github.com/ChadFarrow/boostmebitch',
        zapstore: 'https://zapstore.dev/apps/com.boostmebuddy',
        icon: '🎙️',
        image: '/logos/boostmebitch.svg',
        badge: 'app',
      },
      {
        name: 'Square My Art',
        description: 'Turn any screenshot or picture into square podcast chapter and episode art. Blurred, solid-color or cropped fill, all in the browser.',
        url: 'https://square-my-art.vercel.app',
        github: 'https://github.com/ChadFarrow/square-my-art',
        icon: '🖼️',
        image: '/logos/square-my-art.png',
        badge: 'app',
      },
    ],
  },
  {
    title: 'Bots & Bridges',
    projects: [
      {
        name: 'Helipad-to-Nostr',
        description: 'Webhook receiver connecting Helipad payments to Nostr. Auto-posts boosts with daily/weekly summaries and music show support.',
        url: 'https://primal.net/p/npub17w7592g67helr3qv53ddyf55vj4hnxttxtd8368d92u3zyds3ejs0x40jx',
        icon: '🚁',
        image: '/logos/helipad.jpg',
        badge: 'bridge',
      },
      {
        name: 'LibreRelayBot',
        description: 'IRC-to-Nostr bridge for #SirLibre channel. Monitors and forwards messages in real-time.',
        url: 'https://primal.net/p/npub17pguadnuq8t9umtpdrumkntkygkyg58g2atujwf3454ux9ktc89st95h5r',
        github: 'https://github.com/ChadFarrow/LibreRelayBot',
        icon: '🔗',
        image: '/logos/libre.jpg',
        badge: 'bridge',
      },
      {
        name: 'BoostAfterBoost',
        description: 'IRC-to-Nostr bridge for #BowlAfterBowl channel. Real-time message forwarding to Nostr relays.',
        url: 'https://primal.net/p/npub1fzu692tz2hmty5ljlm0lhm42cx7uu5z3m2j5dvvclqqvk4f4aq8qrctd0g',
        github: 'https://github.com/ChadFarrow/BoostAfterBoost',
        icon: '🔗',
        image: '/logos/boostafterboost.jpg',
        badge: 'bridge',
      },
      {
        name: 'LIT_Bot',
        description: 'Live podcast notifications via PodPing to Nostr. Monitors the podcast ecosystem and broadcasts when shows go live.',
        url: 'https://primal.net/p/npub1plvtjgx7uhujg853ceq20mup5rj7v243pnlkakz4n5qhk6jxsphqu7kcz5',
        github: 'https://github.com/ChadFarrow/LIT_Bot',
        icon: '📡',
        image: '/logos/litbot.png',
        badge: 'bot',
      },
    ],
  },
  {
    title: 'Resources',
    projects: [
      {
        name: 'BoostBot-Starter',
        description: 'Simplified starter for auto-sharing Podcasting 2.0 boosts to Nostr. Quick setup with Helipad webhook integration.',
        url: 'https://github.com/ChadFarrow/BoostBot-Starter',
        github: 'https://github.com/ChadFarrow/BoostBot-Starter',
        icon: '🚀',
        badge: 'starter',
      },
      {
        name: 'RSS Music Site',
        description: 'GitHub template for V4V music platforms. Deploy your own Lightning-powered music site with one click.',
        url: 'https://rss-music-site.vercel.app/',
        github: 'https://github.com/ChadFarrow/RSS-music-site-template',
        icon: '📦',
        badge: 'template',
      },
      {
        name: 'TardBox',
        description: 'Webpage for BoostBox, a self-hosted API for preserving Podcasting 2.0 boostagram metadata through Lightning Network payments.',
        url: 'https://tardbox.com',
        github: 'https://github.com/ChadFarrow/boostbox',
        icon: '📡',
        badge: 'reference',
      },
      {
        name: 'MusicL Playlists',
        description: 'Self-hosted MusicL playlist using Podcasting 2.0 music medium tags. Static documentation and playlist assets.',
        url: 'https://github.com/ChadFarrow/chadf-musicl-playlists',
        github: 'https://github.com/ChadFarrow/chadf-musicl-playlists',
        icon: '📝',
        badge: 'reference',
      },
      {
        name: 'PC 2.0 Wiki',
        description: 'Public reference for Podcasting 2.0: the namespace, the payments, and the plumbing underneath. Built note by note from an Obsidian vault.',
        url: 'https://pc20-wiki.vercel.app',
        github: 'https://github.com/ChadFarrow/pc20-wiki',
        llmsTxt: 'https://pc20-wiki.vercel.app/llms.txt',
        llmsFullTxt: 'https://pc20-wiki.vercel.app/llms-full.txt',
        icon: '📚',
        badge: 'reference',
      },
    ],
  },
];
