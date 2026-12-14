import { OWR_APP_URL } from '../lib/links';

/**
 * Featured Australian army photos, taken from OWR galleries.
 *
 * Field names follow OWR's `GET /api/v1/landing/galleries` response (title,
 * faction_name, image_url, url) so this list can later come from an AU-filtered
 * version of that endpoint, or from Contentful (`galleryFeature`).
 */
export interface GalleryFeature {
  key: string;
  title: string;
  painter: string;
  faction_name: string;
  image_url: string;
  width: number;
  height: number;
  url: string;
}

const g = (id: string) => `${OWR_APP_URL}/galleries/${id}`;

export const GALLERY: Record<string, GalleryFeature> = {
  dwarfs: {
    key: 'dwarfs',
    title: "King Green Beard and the Dworc's of 'Some Mountain Near Zhufbar'",
    painter: 'James Frost-Innes',
    faction_name: 'Dwarfen Mountain Holds',
    image_url: '/images/gallery/jamesf-i-dwarfs.jpg',
    width: 1600,
    height: 649,
    url: g('ad707379-dbe2-49e8-beeb-90b96ef2b283'),
  },
  ogres: {
    key: 'ogres',
    title: 'Ogre Kingdoms Uprising GT 2026',
    painter: 'Güney Yildiz',
    faction_name: 'Ogre Kingdoms',
    image_url: '/images/gallery/gneyy-ogres.jpg',
    width: 1600,
    height: 1200,
    url: g('3fe5ccf7-8f3c-4538-b63f-f1bad358491d'),
  },
  empire: {
    key: 'empire',
    title: 'DannyPaints - Nuln',
    painter: 'Danny Carroll',
    faction_name: 'Empire of Man',
    image_url: '/images/gallery/dannypaints-empire.jpg',
    width: 1600,
    height: 1067,
    url: g('828986f3-d020-48b9-8213-2dc4fcdbca31'),
  },
  darkElves: {
    key: 'darkElves',
    title: 'Fire Nation',
    painter: 'John Ureta',
    faction_name: 'Dark Elves',
    image_url: '/images/gallery/angelis-dark-elves.jpg',
    width: 1600,
    height: 1200,
    url: g('0927d335-8df5-46b3-84c6-6ae074656350'),
  },
  orcs: {
    key: 'orcs',
    title: "Gommo's Nomadic Waaagh",
    painter: 'Colin Goudie',
    faction_name: 'Orc & Goblin Tribes',
    image_url: '/images/gallery/gommo-orcs-goblins.jpg',
    width: 1600,
    height: 1200,
    url: g('dcb871cc-fdd4-4fd7-8c5d-0337847c2054'),
  },
  woodElves: {
    key: 'woodElves',
    title: 'Wood Elf Units',
    painter: 'Jay Bredhauer',
    faction_name: 'Wood Elf Realms',
    image_url: '/images/gallery/jaybredie-wood-elves.jpg',
    width: 900,
    height: 1200,
    url: g('f164ccc4-300c-4a80-baa2-2da2b6898d6b'),
  },
  hollyoneSkaven: {
    key: 'hollyoneSkaven',
    title: 'Rats',
    painter: 'Aaron Holland',
    faction_name: 'Skaven',
    image_url: '/images/gallery/hollyone-skaven.jpg',
    width: 1600,
    height: 1200,
    url: g('0507d50e-1c52-4eea-a72c-077ae23b1058'),
  },
  matthewp6Skaven: {
    key: 'matthewp6Skaven',
    title: 'Skaven Warhost',
    painter: 'Mathew Purchase',
    faction_name: 'Skaven',
    image_url: '/images/gallery/matthewp6-skaven.jpg',
    width: 1600,
    height: 1200,
    url: g('2cf6ed8c-93a0-47fb-8e9b-2d9da8d0e8c5'),
  },
  gneyyLizardmen: {
    key: 'gneyyLizardmen',
    title: 'The Great Plan',
    painter: 'Güney Yildiz',
    faction_name: 'Lizardmen',
    image_url: '/images/gallery/gneyy-lizardmen.jpg',
    width: 1600,
    height: 1200,
    url: g('5cb574a1-6b04-403a-b525-2462c8971122'),
  },
  gh0stDaemons: {
    key: 'gh0stDaemons',
    title: 'Demons do exist',
    painter: 'Alex S',
    faction_name: 'Daemons of Chaos',
    image_url: '/images/gallery/gh0st-daemons.jpg',
    width: 1600,
    height: 1152,
    url: g('74b45748-c23e-4d9d-8249-c839a1d7677d'),
  },
  starkyHighElves: {
    key: 'starkyHighElves',
    title: 'Starky High Elves',
    painter: 'Daniel Stark',
    faction_name: 'High Elf Realms',
    image_url: '/images/gallery/starky23-high-elves.jpg',
    width: 1600,
    height: 901,
    url: g('7cc760f5-52ad-4c21-8d30-9a47c9076657'),
  },
  dannyExiles: {
    key: 'dannyExiles',
    title: 'DannyPaints - Bretonnian Exiles',
    painter: 'Danny Carroll',
    faction_name: 'Kingdom of Bretonnia',
    image_url: '/images/gallery/dannypaints-bretonnian-exiles.jpg',
    width: 1600,
    height: 1067,
    url: g('81531449-5fc4-4986-adec-cba6398503d4'),
  },
  treeOgres: {
    key: 'treeOgres',
    title: 'Tree Ogres at Cold Combat',
    painter: 'Jacob Laetus',
    faction_name: 'Ogre Kingdoms',
    image_url: '/images/gallery/the-ancients-tree-ogres.jpg',
    width: 1600,
    height: 1200,
    url: g('a4749260-8b95-45e5-9561-b173d29e0f18'),
  },
  dentistHighElves: {
    key: 'dentistHighElves',
    title: "The Dentist's High Elves",
    painter: 'Cameron White',
    faction_name: 'High Elf Realms',
    image_url: '/images/gallery/the-dentist-high-elves.jpg',
    width: 1600,
    height: 1200,
    url: g('baa41836-a841-4e58-948e-e87404c110fb'),
  },
  dentistBretonnia: {
    key: 'dentistBretonnia',
    title: 'Royal Blue Bretonnians',
    painter: 'Cameron White',
    faction_name: 'Kingdom of Bretonnia',
    image_url: '/images/gallery/the-dentist-bretonnia.jpg',
    width: 1594,
    height: 1200,
    url: g('bc363cc1-012c-4084-be16-4ccfc2fa2abd'),
  },
};

/** Landscape photos that work as a wide background or a card image. Rotated on each visit. */
export const ROTATION: GalleryFeature[] = Object.values(GALLERY).filter((p) => p.width > p.height);
