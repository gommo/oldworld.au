import type { EntryFieldTypes } from 'contentful';

/**
 * Planned Contentful content types. Nothing reads these yet: the site builds from
 * docs/ markdown. They mirror what the pages already use, so moving content into
 * Contentful means swapping a loader, not rewriting pages.
 */

/** A policy or info page (today: one file in docs/). */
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
