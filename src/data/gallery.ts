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
};
