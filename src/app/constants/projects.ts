export interface Project {
  name: string;
  description: string;
  tags: string[];
  category: 'software' | 'hardware' | 'hobby';
  status?: 'Live' | 'Released' | 'On hold' | 'Active' | 'WIP';
  updated?: string;
  link?: string;
  image?: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'Whose News',
    description: 'A self-hosted daily newspaper built from the RSS feeds you already follow. Stories are grouped across outlets, with who owns each one.',
    tags: ['RSS', 'Self-hosted', 'Cloudflare Workers', 'D1'],
    category: 'software',
    status: 'On hold',
    updated: 'Oct 2026',
    link: 'https://whosenews.org',
    image: '/projects/whosenews.png',
  },
  {
    name: 'TopoDot Watch Face',
    description: 'Garmin watch face, published on the Connect IQ store and worn every day: an LED dot-matrix clock over a topo map of Mt. Rainier, with 30+ configurable metrics. Built for AMOLED.',
    tags: ['Monkey C', 'Connect IQ', 'GDAL', 'USGS elevation data'],
    category: 'hardware',
    status: 'Released',
    updated: 'Sep 2026',
    link: 'https://teehutchens.github.io/TopoDot/',
    image: '/projects/topodot.png',
  },
  {
    name: 'letmespam',
    description: 'A Claude Code plugin that lets you type out every thought line by line, then send it as one message, optionally condensed by a cheaper model first.',
    tags: ['Claude Code', 'Plugin', 'Hooks', 'LLMs'],
    category: 'software',
    status: 'Live',
    updated: 'Oct 2026',
    link: 'https://github.com/TeeHutchens/letmespam',
  },
  {
    name: 'Homelab',
    description: 'A Raspberry Pi and a Mac Mini running my home: Docker services, smart home automation, Discord bots, and local LLMs with a shared memory server my AI tools use.',
    tags: ['Docker', 'Raspberry Pi', 'Ollama', 'MCP', 'Home Assistant', 'Pi-hole', 'WireGuard', 'Matter'],
    category: 'hardware',
    status: 'Active',
    updated: 'Oct 2026',
  },
  {
    name: 'Trackmania Bot',
    description: 'Using Openplanet API to build a bot that compares times on a regional leaderboard and races against friends.',
    tags: ['API', 'Discord', 'Openplanet'],
    category: 'software',
  },
  {
    name: 'iPods in 2026',
    description: 'Rebuilding an iPod Classic 6th gen to hold 1TB of music and accomplish a childhood dream.',
    tags: ['Firmware', 'iFlashQuad', 'Rockbox', 'MusicBee'],
    category: 'hobby',
  },
  {
    name: 'Retro Website Resume',
    description: 'This site — personal resume built with Next.js and a retro macOS aesthetic.',
    tags: ['Next.js', 'React', 'TypeScript'],
    category: 'software',
    link: 'https://github.com/TeeHutchens/Retro-Website-Resume',
  },
];
