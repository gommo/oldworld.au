import { getCollection, render, type CollectionEntry } from 'astro:content';

export type DocEntry = CollectionEntry<'docs'>;

/** Display names and order for the docs/ sub-folders. */
export const SECTIONS: { key: string; label: string }[] = [
  { key: 'seasons', label: 'Seasons & Masters' },
  { key: 'governance', label: 'Governance' },
  { key: 'national-team', label: 'National Team' },
  { key: 'entity', label: 'The Association' },
  { key: '', label: 'General' },
];

export interface DocSummary {
  id: string;
  href: string;
  title: string;
  section: string;
  draft: boolean;
}

export function sectionOf(id: string): string {
  return id.includes('/') ? id.split('/')[0] : '';
}

/** Title comes from frontmatter, else the doc's `# Heading` (lifted by remark-docs), else the file name. */
export async function docTitle(entry: DocEntry): Promise<string> {
  if (entry.data.title) return entry.data.title;
  const { remarkPluginFrontmatter } = await render(entry);
  return (remarkPluginFrontmatter?.title as string | undefined) ?? entry.id;
}

/** Strip the `(DRAFT)` / `(DRAFT SKELETON)` marker from a title for display; flag it separately. */
export function splitDraft(title: string): { title: string; draft: boolean } {
  const m = title.match(/^(.*?)\s*\((DRAFT[^)]*)\)\s*$/i);
  return m ? { title: m[1], draft: true } : { title, draft: false };
}

export async function listDocs(): Promise<DocSummary[]> {
  const entries = await getCollection('docs');
  const out = await Promise.all(
    entries.map(async (e) => {
      const { title, draft } = splitDraft(await docTitle(e));
      return { id: e.id, href: `/docs/${e.id}/`, title, section: sectionOf(e.id), draft };
    }),
  );
  return out.sort((a, b) => a.title.localeCompare(b.title));
}
