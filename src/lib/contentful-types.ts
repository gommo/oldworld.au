import type { EntryFieldTypes } from 'contentful';

/**
 * Planned Contentful content types. Nothing reads these yet: the site's pages are
 * hand-built Astro pages under src/pages/.
 */

/** A policy or info page. */
export interface PageSkeleton {
  contentTypeId: 'page';
  fields: {
    title: EntryFieldTypes.Symbol;
    slug: EntryFieldTypes.Symbol; // e.g. `governance/code-of-conduct`
    section: EntryFieldTypes.Symbol; // governance | seasons | entity | national-team
    summary?: EntryFieldTypes.Text;
    body: EntryFieldTypes.RichText;
    order?: EntryFieldTypes.Integer;
  };
}

/** A featured army photo (today: src/data/gallery.ts). */
export interface GalleryFeatureSkeleton {
  contentTypeId: 'galleryFeature';
  fields: {
    title: EntryFieldTypes.Symbol;
    painter: EntryFieldTypes.Symbol;
    faction: EntryFieldTypes.Symbol;
    image: EntryFieldTypes.AssetLink;
    owrGalleryUrl?: EntryFieldTypes.Symbol;
  };
}
