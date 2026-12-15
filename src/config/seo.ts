import { withBase } from './paths';

export type Faq = { q: string; a: string; todo?: string | string[] };
export type Crumb = { name: string; href: string };

/** FAQPage JSON-LD */
export function faqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.todo ? `${f.a}${Array.isArray(f.todo) ? f.todo.join('') : f.todo}` : f.a,
      },
    })),
  };
}

/** BreadcrumbList JSON-LD（crumbs 含首頁，href 為站內路徑） */
export function breadcrumbJsonLd(crumbs: Crumb[], base: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(withBase(c.href), base).href,
    })),
  };
}
