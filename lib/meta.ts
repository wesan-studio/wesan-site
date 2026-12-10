import type { Metadata } from 'next';

export const SITE_URL = 'https://wesan.co';

/* The share card's fixed fields. A page that sets its own openGraph replaces the layout's whole object
   (metadata merges shallowly), so every page starts from these. */
export const SITE_OG = { type: 'website', siteName: 'Wesan', locale: 'en_GB' } as const;

/** A page's head: title and description, the canonical URL, and a share card that says the same. */
export function pageMeta(path: string, title: string | undefined, description: string | undefined): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { ...SITE_OG, url: path, description },
  };
}
