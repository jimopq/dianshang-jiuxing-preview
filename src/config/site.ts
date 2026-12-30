/**
 * 全站集中設定。所有【待確認】項目都在這裡，日後只改這個檔案。
 * 2026-12-15：定位改為全程代操。不提供代客開帳號。
 */

/** 畫面上顯示「【待確認】」黃色標籤時使用的文字 */
export const TODO = {
  price: '【待確認：方案與價格】',
  invoice: '【待確認：發票】',
  adSpend: '【待確認：廣告費支付方式】',
  brand: '【待確認：主色】',
  form: '【待確認：表單接收方式】',
  line: '【待確認：LINE 連結】',
  industry: '【待確認：優先產業】',
  tracking: '【待確認：追蹤碼】',
  partner: '【待確認：是否有官方夥伴資格】',
  team: '【待確認：團隊成員資料】',
  clients: '【待確認：客戶授權與 logo】',
  newsDate: '【待確認：發布日期】',
  legal: '【待確認：需法務確認】',
  company: '【待確認：公司資訊】',
  tax: '【待確認：稅務需會計師確認】',
  portal: '【待確認：客戶查看報表的入口】',
} as const;

/** Jim 於 2026-12-15 確認、可以寫上網站的事實。不要改成更精確的年數，也不要補客戶數。 */
export const facts = {
  years: '操作經驗 10 年以上',
  clients: '客戶以大型客戶為主',
} as const;

/**
 * 公司資訊。已確認的欄位直接顯示；地址與電話尚未提供，留空時畫面隱藏這兩列。
 * 之後只要填入 address / phone，頁尾與各公司資訊區塊就會自動出現。
 * 公司名稱、Email、統一編號若留空，畫面仍顯示【待確認：公司資訊】。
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
  // Logo 已換成 J lab. 字標；主色仍為暫定中性色（色碼在 src/styles/global.css）
  logoText: '廣告研究所',
  // 【待確認：LINE 連結】確定後填入 https://lin.ee/xxxx；目前 href="#"
  lineUrl: '#',
  // 【待確認：表單接收方式】Email、Google 表單或資料庫；目前 action 留空、不送出
  formAction: '',
  // 主行動已定為預約代操諮詢，不再提供「免費試用 AI 投放規劃」
  ctaConsult: { label: '預約代操諮詢', href: '/contact' },
  // 【待確認：追蹤碼】GA4 / Meta Pixel 先不放任何真實 ID，見 src/layouts/Base.astro 註解
  ga4Id: '',
  metaPixelId: '',
} as const;

/** 文章分類（知識整理；不是自助工具分類頁） */
export const categories = ['新手入門', 'Meta 廣告', 'Google 廣告', '素材與文案', 'AI 工具'] as const;

export const categorySlug: Record<string, string> = {
  '新手入門': 'beginner',
  'Meta 廣告': 'meta',
  'Google 廣告': 'google',
  '素材與文案': 'creative',
  'AI 工具': 'ai',
};
