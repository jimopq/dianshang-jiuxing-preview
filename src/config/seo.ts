import { withBase } from './paths';
import { company, site } from './site';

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

/** Organization JSON-LD。品牌名稱維持 J Lab廣告研究所；已確認的公司欄位才輸出。 */
export function organizationJsonLd() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.siteUrl,
  };
  if (company.name) data.legalName = company.name;
  if (company.email) data.email = company.email;
  if (company.taxId) data.taxID = company.taxId;
  if (company.address) data.address = company.address;
  if (company.phone) data.telephone = company.phone;
  return data;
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
