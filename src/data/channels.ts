// Australian Old World channels and podcasts. Hand-kept for now; moves to Contentful later.
// Images in public/images/channels/ were pulled from each channel's public YouTube page (Dec 2026).

export interface Video {
  id: string;
  title: string;
  date: string; // ISO date
}

export interface Channel {
  slug: string;
  name: string;
  handle: string;
  url: string;
  tagline: string;
  where?: string;
  kind: string;
  videos: number;
  banner?: string;
  avatar: string;
  podcast?: string;
  shops?: { label: string; url: string }[];
  latest: Video[];
}

export const channels: Channel[] = [
  {
    slug: 'fanatics',
    name: 'Old World Fanatics',
    handle: '@oldworldfanatics',
    url: 'https://www.youtube.com/@oldworldfanatics',
    tagline: 'Three wargamers lost in The Old World. Weekly podcast on news, rumours, lists and the Australian scene.',
    kind: 'Podcast',
    videos: 477,
    avatar: '/images/channels/fanatics-avatar.jpg',
    banner: '/images/channels/fanatics-banner.jpg',
    podcast: 'https://open.spotify.com/show/5OuepKex90r3A7M72OuLN4',
    latest: [
      { id: 'HkTpj6dnKg8', title: 'What Cheese Is Santa Bringing? Christmas Chaos Draw | EP174', date: '2026-12-09' },
      { id: 'drbMVTP4u-U', title: '2nd Edition in 2028? Rumour Round-Up & Tomb Kings Dynasties | EP173', date: '2026-12-01' },
      { id: '8HXN9FNeIcg', title: 'LIVE: Pegasus Knights, Questing Hosts & TK Dynasties + Masters Wrap-Up | EP172', date: '2026-11-24' },
    ],
  },
  {
    slug: '2plus',
    name: 'The 2+ Podcast',
    handle: '@2pluspodcast',
    url: 'https://www.youtube.com/@2pluspodcast',
    tagline: 'Guides and discussions: army breakdowns, unit picks and tactics for getting better at the game.',
    kind: 'Guides',
    videos: 467,
    avatar: '/images/channels/2plus-avatar.jpg',
    shops: [
      { label: "Alex's guides", url: 'https://alexfromtwoplus.gumroad.com/' },
      { label: "Patrick's guides", url: 'https://paddyfromtwoplus.gumroad.com/' },
    ],
    latest: [
      { id: '511VR7FKim8', title: 'The FIVE Best Wood Elf Units And How To Play Them (Revisited)', date: '2026-12-10' },
      { id: 'LJFSDzp2VZg', title: 'The High Elf Army I WANT To Play In Warhammer: The Old World', date: '2026-12-07' },
      { id: 'MyF9rW6VHhY', title: 'THREE Ways to Capture More Objectives', date: '2026-12-03' },
    ],
  },
  {
    slug: 'behemoths',
    name: 'Old World Behemoths',
    handle: '@OldWorldBehemoths',
    url: 'https://www.youtube.com/@OldWorldBehemoths',
    tagline: 'Hobby, new releases, event prep and strategy, growing alongside the community.',
    kind: 'Podcast',
    videos: 75,
    avatar: '/images/channels/behemoths-avatar.jpg',
    banner: '/images/channels/behemoths-banner.jpg',
    latest: [
      { id: 'EZqTpQz-x9A', title: 'The Tournament App That Turns Photos Into Battle Reports', date: '2026-12-10' },
      { id: 'r2Bymwc1Aso', title: 'The 3D-Printing Filament Prophecy', date: '2026-12-03' },
      { id: 'OrjN5DZtEUg', title: 'Old World Rankings Is Changing the Game! | Behemoths Podcast', date: '2026-12-03' },
    ],
  },
  {
    slug: 'shady',
    name: 'Shady Casters',
    handle: '@TheShadyCasters',
    url: 'https://www.youtube.com/@TheShadyCasters',
    tagline: "Tactics, army guides and rules questions. They don't mind a miscast.",
    kind: 'Guides',
    videos: 65,
    avatar: '/images/channels/shady-avatar.jpg',
    banner: '/images/channels/shady-banner.jpg',
    latest: [
      { id: 'c4VoN04JhIc', title: 'Win Before Turn 1: Old World Deployment Guide', date: '2026-12-14' },
      { id: '2d0kd0CPQHg', title: 'Beastmen Tactics Warhammer the Old World', date: '2026-11-26' },
      { id: 'jhplfBLRaAI', title: 'Resolving Multiple Units in Combats Wrong? Warhammer The Old World', date: '2026-11-10' },
    ],
  },
  {
    slug: 'dwellers',
    name: 'The Dwellers Below',
    handle: '@TheDwellersBelow',
    url: 'https://www.youtube.com/@TheDwellersBelow',
    tagline: 'A Warhammer: The Old World podcast from Melbourne.',
    where: 'Melbourne',
    kind: 'Podcast',
    videos: 41,
    avatar: '/images/channels/dwellers-avatar.jpg',
    banner: '/images/channels/dwellers-banner.jpg',
    latest: [
      { id: '-j3MXJo4SCc', title: 'Oh my god they STILL EXIST? Rare Dwellers ep in the wild', date: '2026-04-07' },
      { id: '6BncjVOxl8Q', title: 'New Army Regrets?!?', date: '2025-09-11' },
      { id: '4BPHEfQoxD0', title: 'The Dwellers review The Grand Army of Cathay', date: '2025-07-18' },
    ],
  },
];
