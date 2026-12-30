/**
 * 全站集中設定。
 * 2026-12-15：定位改為全程代操。不提供代客開帳號。
 */

/** Jim 於 2026-12-15 確認、可以寫上網站的事實。不要改成更精確的年數，也不要補客戶數。 */
export const facts = {
  years: '操作經驗 10 年以上',
  clients: '客戶以大型客戶為主',
} as const;

/** 費用、範圍、付款、退款與代理商條件的統一說法 */
export const termsNote = '依雙方另行確認的合約或報價單為準。';

/** 發票說法，與服務條款一致 */
export const invoiceNote = '統一發票依相關稅法規定開立。';

/**
 * 公司資訊。已確認的欄位直接顯示；地址與電話尚未提供，留空時畫面隱藏這兩列。
 * 之後只要填入 address / phone，頁尾與各公司資訊區塊就會自動出現。
 */
export const company = {
  name: '境勻國際有限公司',
  address: '', // 地址尚未提供，確認後填入
  email: 'service@jj-smarthome.com',
  phone: '', // 電話尚未提供，確認後填入
  taxId: '90680295',
};

export type CompanyRowKey = 'name' | 'address' | 'email' | 'phone' | 'taxId';

export type CompanyRow = {
  key: CompanyRowKey;
  label: string;
  value: string;
  href?: string;
};

const optionalCompanyKeys = new Set<CompanyRowKey>(['address', 'phone']);

/** 公司資訊列。地址、電話未填時略過，方便日後補上。 */
export function companyInfoRows(): CompanyRow[] {
  const rows: CompanyRow[] = [
    { key: 'name', label: '公司名稱', value: company.name },
    { key: 'address', label: '地址', value: company.address },
    {
      key: 'email',
      label: 'Email',
      value: company.email,
      href: company.email ? `mailto:${company.email}` : undefined,
    },
    { key: 'phone', label: '電話', value: company.phone },
    { key: 'taxId', label: '統一編號', value: company.taxId },
  ];
  return rows.filter((row) => row.value || !optionalCompanyKeys.has(row.key));
}

function mailtoHref(subject: string, body: string): string {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** 代操諮詢：預填主旨與內容範本 */
export const consultMailto = mailtoHref(
  '代操諮詢',
  ['品牌／公司：', '產品：', '目標：', '每月預算：', '', '其他想說明的內容：', ''].join('\n'),
);

/** 代理商合作：另設主旨 */
export const agencyMailto = mailtoHref(
  '代理商合作',
  ['代理商名稱：', '合作需求：', '預計合作的平台或服務：', '每月預算（若已知）：', '', '其他想說明的內容：', ''].join('\n'),
);

/** 主導覽（含下拉）。href 為各群組的總覽頁。 */
export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };
export const nav: NavItem[] = [
  {
    href: '/services',
    label: '代操服務',
    children: [
      { href: '/services', label: '服務總覽' },
      { href: '/services/managed', label: '廣告代操' },
      { href: '/services/creative', label: '素材與文案' },
      { href: '/services/ad-checkup', label: '廣告健檢' },
      { href: '/ai-tools', label: '代操能力' },
      { href: '/ai-tools/reports', label: '雲端即時報表' },
    ],
  },
  {
    href: '/platforms',
    label: '平台廣告指南',
    children: [
      { href: '/platforms', label: '平台總覽' },
      { href: '/platforms/meta', label: 'Meta（FB／IG）' },
      { href: '/platforms/google', label: 'Google' },
      { href: '/platforms/tiktok', label: 'TikTok' },
      { href: '/platforms/line', label: 'LINE' },
    ],
  },
  {
    href: '/blog',
    label: '知識文章',
    children: [
      { href: '/blog', label: '全部文章' },
      { href: '/resources', label: '學習資源' },
      { href: '/news', label: '最新消息' },
    ],
  },
  { href: '/store-tools', label: '開店神器' },
  { href: '/pricing', label: '合作方式' },
  { href: '/agency', label: '代理商合作' },
  {
    href: '/about',
    label: '關於',
    children: [
      { href: '/about', label: '關於 J Lab' },
      { href: '/faq', label: '常見問題' },
    ],
  },
  { href: '/contact', label: '聯絡' },
];

/** 頁尾連結群組 */
export const footerGroups = [
  {
    title: '服務',
    links: [
      { href: '/services', label: '服務總覽' },
      { href: '/services/managed', label: '廣告代操' },
      { href: '/store-tools', label: '開店神器' },
      { href: '/ai-tools', label: '代操能力' },
      { href: '/ai-tools/reports', label: '雲端即時報表' },
      { href: '/features', label: '四個重點' },
      { href: '/pricing', label: '合作方式' },
    ],
  },
  {
    title: '平台指南',
    links: [
      { href: '/platforms/meta', label: 'Meta（FB／IG）' },
      { href: '/platforms/google', label: 'Google' },
      { href: '/platforms/tiktok', label: 'TikTok' },
      { href: '/platforms/line', label: 'LINE' },
    ],
  },
  {
    title: '合作與資源',
    links: [
      { href: '/agency', label: '代理商合作' },
      { href: '/blog', label: '知識文章' },
      { href: '/resources', label: '學習資源' },
      { href: '/news', label: '最新消息' },
      { href: '/faq', label: '常見問題' },
      { href: '/about', label: '關於 J Lab廣告研究所' },
    ],
  },
];

export const site = {
  name: 'J Lab廣告研究所',
  shortName: 'J Lab',
  tagline: '專業團隊代操，投得有方法',
  description:
    'J Lab廣告研究所提供廣告代操。操作經驗 10 年以上的團隊，結合第一方與第三方數據和 AI 演算法，替客戶規劃、投放與優化，並以雲端即時報表呈現成效。客戶以大型客戶為主，也歡迎廣告代理商合作。',
  locale: 'zh-Hant-TW',
  // 正式網域（apex）。與 astro.config.mjs 的 site 一致；網站從網域根路徑提供。
  siteUrl: 'https://jlab.com.tw',
  // Logo 已換成 J lab. 字標；色系為炭黑、暖灰白與金色（色碼在 src/styles/global.css）
  logoText: '廣告研究所',
  // 主行動已定為預約代操諮詢
  ctaConsult: { label: '預約代操諮詢', href: '/contact' },
  ga4Id: '',
  metaPixelId: '',
} as const;

/** 文章分類（知識整理） */
export const categories = ['新手入門', 'Meta 廣告', 'Google 廣告', '素材與文案', 'AI 工具'] as const;

export const categorySlug: Record<string, string> = {
  '新手入門': 'beginner',
  'Meta 廣告': 'meta',
  'Google 廣告': 'google',
  '素材與文案': 'creative',
  'AI 工具': 'ai',
};
