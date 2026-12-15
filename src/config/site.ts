/**
 * 全站集中設定。所有【待確認】項目都在這裡，日後只改這個檔案。
 * 規劃文件：電商救星-官網規劃.md（第 11 節待確認清單）
 */

/** 畫面上顯示「【待確認】」黃色標籤時使用的文字 */
export const TODO = {
  domain: '【待確認：網域】',
  price: '【待確認：方案與價格】',
  accountInvoice: '【待確認：開戶與發票管道】',
  brand: '【待確認：主色與 logo】',
  form: '【待確認：表單接收方式】',
  line: '【待確認：LINE 連結】',
  cta: '【待確認：首頁行動呼籲用哪一個】',
  industry: '【待確認：優先產業】',
  tracking: '【待確認：追蹤碼】',
  service: '【待確認：是否提供此服務】',
  partner: '【待確認：是否有官方夥伴資格】',
  team: '【待確認：團隊成員資料】',
  clients: '【待確認：客戶授權與 logo】',
  newsDate: '【待確認：發布日期】',
  legal: '【待確認：需法務確認】',
  company: '【待確認：公司資訊】',
  tax: '【待確認：稅務需會計師確認】',
  stage2: '【待確認：第二階段開放時程】',
  stage3: '【待確認：第三階段開放時程與媒體管道】',
} as const;

/** 公司資訊：全部【待確認】，留空時畫面會顯示黃色標籤。確認後直接填入字串。 */
export const company = {
  name: '', // 公司名稱
  address: '', // 地址
  email: '', // Email
  phone: '', // 電話
  taxId: '', // 統一編號
};

/** 主導覽（含下拉）。href 為各群組的總覽頁。 */
export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };
export const nav: NavItem[] = [
  {
    href: '/services',
    label: '產品與服務',
    children: [
      { href: '/services', label: '服務總覽' },
      { href: '/ai-tools', label: 'AI 工具' },
      { href: '/ai-tools/ad-planner', label: '　AI 投放規劃' },
      { href: '/ai-tools/copywriter', label: '　素材文案產生器' },
      { href: '/ai-tools/reports', label: '　白話報表' },
      { href: '/ai-tools/balance-alert', label: '　餘額提醒' },
      { href: '/services/creative', label: '素材與文案製作' },
      { href: '/services/ad-checkup', label: '一對一廣告健檢' },
      { href: '/services/managed', label: '代操升級' },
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
  { href: '/pricing', label: '方案' },
  {
    href: '/about',
    label: '關於',
    children: [
      { href: '/about', label: '關於電商救星' },
      { href: '/app', label: '會員中心（規劃中）' },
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
      { href: '/ai-tools', label: 'AI 工具' },
      { href: '/services/creative', label: '素材與文案製作' },
      { href: '/services/ad-checkup', label: '一對一廣告健檢' },
      { href: '/services/managed', label: '代操升級' },
      { href: '/pricing', label: '方案' },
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
    title: '資源',
    links: [
      { href: '/blog', label: '知識文章' },
      { href: '/resources', label: '學習資源' },
      { href: '/news', label: '最新消息' },
      { href: '/faq', label: '常見問題' },
      { href: '/app', label: '會員中心' },
    ],
  },
];

export const site = {
  name: '電商救星',
  tagline: '自己投廣告，也可以投得有方法',
  description:
    '電商救星是給台灣中小電商和店家的自助投廣平台：填好產品和預算，AI 幫你規劃受眾、素材文案和廣告設定，再用白話報表說明成效。',
  locale: 'zh-Hant-TW',
  // 【待確認：網域】正式網域尚未決定。預覽站原點與 astro.config.mjs 的 site 一致，
  // 頁面實際路徑還要加上 base：/dianshang-jiuxing-preview
  siteUrl: 'https://jimopq.github.io',
  // 【待確認：主色與 logo】目前為暫定文字 logo 與中性暫定色（色碼在 src/styles/global.css）
  logoText: '電商救星',
  // 【待確認：LINE 連結】確定後填入 https://lin.ee/xxxx；目前 href="#"
  lineUrl: '#',
  // 【待確認：表單接收方式】Email、Google 表單或資料庫；目前 action 留空、不送出
  formAction: '',
  // 【待確認：首頁行動呼籲】「免費試用」與「預約諮詢」兩個都先放
  ctaTrial: { label: '免費試用 AI 投放規劃', href: '/contact' },
  ctaConsult: { label: '預約諮詢', href: '/contact' },
  // 【待確認：追蹤碼】GA4 / Meta Pixel 先不放任何真實 ID，見 src/layouts/Base.astro 註解
  ga4Id: '',
  metaPixelId: '',
} as const;

/** 文章分類（第 8 節 1～5 類；「案例分享」先不放文章） */
export const categories = ['新手入門', 'Meta 廣告', 'Google 廣告', '素材與文案', 'AI 工具'] as const;

export const categorySlug: Record<string, string> = {
  '新手入門': 'beginner',
  'Meta 廣告': 'meta',
  'Google 廣告': 'google',
  '素材與文案': 'creative',
  'AI 工具': 'ai',
};
