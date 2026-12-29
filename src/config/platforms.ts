import type { Faq } from './seo';
import { TODO } from './site';

export type Platform = {
  slug: string;
  name: string;
  short: string;
  fit: string[];
  goals: string[];
  adTypes: { name: string; desc: string }[];
  aiHelp: string[];
  checklist: string[];
  posts: string[]; // 文章 slug
  faqs: Faq[];
  officialName: string;
  officialUrl: string;
};

const noAccount: Faq = {
  q: 'J Lab廣告研究所會幫我開這個平台的廣告帳號嗎？',
  a: '不會。J Lab廣告研究所不提供代客開帳號，也不代開廣告帳號。發票尚未決定，目前不承諾開立。廣告費支付方式也尚未決定，不承諾代收或儲值。',
  todo: [TODO.invoice, TODO.adSpend],
};
const verify = '⚠️ 需要查證：';

export const platforms: Platform[] = [
  {
    slug: 'meta',
    name: 'Meta（Facebook／Instagram）',
    short: '以圖片與影片觸及潛在客人，適合讓新客人認識商品。',
    fit: ['視覺吸引力強的商品（服飾、配件、居家、食品、美容用品等）', '客單價與毛利能支撐測試期的店家', '需要持續曝光與再行銷的品牌'],
    goals: ['曝光與品牌認知', '帶流量到商品頁', '收集名單', '促成購買'],
    adTypes: [
      { name: '圖片與影片廣告', desc: '放在動態消息、限時動態、Reels 等版位，用素材吸引人點進來。' + verify + '版位名稱與規格會調整。' },
      { name: '輪播與商品型廣告', desc: '一則廣告展示多項商品，適合商品數量多的店家。' + verify + '商品目錄的串接方式。' },
      { name: '再行銷', desc: '對看過網站、加入購物車但沒買的人再次出現。' + verify + '資料追蹤的設定與隱私規範。' },
    ],
    aiHelp: ['團隊用 AI 演算法整理受眾方向與預算分配，再由人員投放', '素材與文案由團隊準備並用於測試', '客戶用雲端即時報表看成效，調整由團隊執行'],
    checklist: ['確認目標只有一個', '粉絲專頁、廣告帳號與付款方式就緒', '網站追蹤已安裝並測試', '準備 2～3 組素材與文案', '決定測試預算與天數'],
    posts: ['first-facebook-ad-checklist', 'fb-ig-creative-sizes', 'meta-business-assets-permissions', 'ad-report-6-metrics'],
    faqs: [
      { q: '我沒有粉絲專頁可以投嗎？', a: '一般需要粉專作為發布身分。⚠️ 需要查證：最新要求請見 Meta 官方說明。' },
      { q: '小預算適合投 Meta 嗎？', a: '可以先小額測試，但資料量少時結論較不穩，建議給足觀察期。' },
      noAccount,
    ],
    officialName: 'Meta 商業說明中心',
    officialUrl: 'https://www.facebook.com/business/help',
  },
  {
    slug: 'google',
    name: 'Google',
    short: '在人們主動搜尋或瀏覽時出現，適合有明確需求的商品。',
    fit: ['有人會主動搜尋的商品或品牌', '商品資訊完整、可上架商品資料的電商', '毛利能承擔點擊成本的店家'],
    goals: ['接住已有需求的搜尋', '帶來高意圖流量', '促成購買', '守住品牌字'],
    adTypes: [
      { name: '搜尋廣告', desc: '使用者搜尋關鍵字時出現文字廣告，離成交最近。' + verify + '關鍵字比對方式與政策。' },
      { name: '購物廣告', desc: '以商品圖、價格呈現，需要提供商品資料。' + verify + '商品資料的格式與審核要求。' },
      { name: 'YouTube 影片廣告', desc: '在影片觀看情境中觸及人，適合說明型、示範型商品。' + verify + '版位與計價方式。' },
      { name: '多媒體廣告', desc: '在合作網站與應用程式上以圖像呈現，常用於擴大觸及與再行銷。' + verify + '最新版位與限制。' },
      { name: 'Performance Max（PMax）', desc: '由系統跨多個版位自動搭配素材與投放，需要提供素材與目標。' + verify + '功能與可控程度經常更新。' },
    ],
    aiHelp: ['團隊評估是否先投搜尋、預算如何分配，並代為投放', '搜尋廣告標題與說明由團隊準備多個版本', '點擊、成本與轉換整理進雲端即時報表'],
    checklist: ['列出客人會搜尋的 10 個字', '確認網站手機版順暢並可追蹤購買', '決定每日預算與目標成本', '準備否定關鍵字清單', '若用購物廣告，確認商品資料完整'],
    posts: ['google-search-ads-for-ecommerce', 'ad-budget-planning', 'ad-report-6-metrics', 'ad-performance-5-checks'],
    faqs: [
      { q: '搜尋廣告和購物廣告差在哪？', a: '搜尋廣告以文字為主，購物廣告以商品圖與價格呈現。哪個適合要看商品與資料準備程度。' + verify + '最新型式請見官方說明。' },
      { q: 'PMax 適合新手嗎？', a: '它由系統自動搭配，操作簡單但可控性較低，建議先理解基本概念與追蹤設定。' + verify },
      noAccount,
    ],
    officialName: 'Google Ads 說明中心',
    officialUrl: 'https://support.google.com/google-ads',
  },
  {
    slug: 'tiktok',
    name: 'TikTok',
    short: '以短影音吸引注意，適合容易用影片展示的商品。',
    fit: ['容易用影片展示使用情境的商品', '目標客群年齡偏輕的品牌', '能持續產出影片素材的團隊'],
    goals: ['提升品牌認知', '帶流量', '促成購買', '測試哪種內容有反應'],
    adTypes: [
      { name: '資訊流影片廣告', desc: '混在使用者滑動的影片之間，素材需貼近原生內容。' + verify + '版位與規格。' },
      { name: '商品與購物相關廣告', desc: '結合商品展示的形式，可用地區與條件各異。' + verify + '台灣是否可用及資格。' },
    ],
    aiHelp: ['團隊規劃影片素材方向與測試方式，並代為投放', '影片開頭與字幕文案由團隊準備', '哪支影片值得加碼，由團隊依報表判斷'],
    checklist: ['確認商品適合影片展示', '準備 3～5 支直式影片與字幕', '落地頁與追蹤已測試', '確認音樂與素材的授權', '決定小額測試預算'],
    posts: ['tiktok-ads-preparation', 'ad-performance-5-checks', 'ad-report-6-metrics'],
    faqs: [
      { q: '沒有拍片經驗可以投嗎？', a: '可以從簡單的商品展示開始，素材需要持續測試與調整。' },
      { q: '廣告音樂可以隨便用嗎？', a: '不建議。商用音樂有授權規定。' + verify + '請查官方政策。' },
      noAccount,
    ],
    officialName: 'TikTok 廣告說明中心',
    officialUrl: 'https://ads.tiktok.com/help',
  },
  {
    slug: 'line',
    name: 'LINE',
    short: '在台灣使用普及的通訊平台，適合經營既有客人與在地客群。',
    fit: ['已有 LINE 官方帳號與好友的店家', '客群為台灣在地、重視互動與回購的品牌', '有活動、優惠需要主動通知的店家'],
    goals: ['增加好友', '喚回舊客', '推播活動訊息', '帶流量到商品頁'],
    adTypes: [
      { name: '好友招募型廣告', desc: '以廣告吸引人加入官方帳號，累積可聯繫的客人。' + verify + '產品名稱與投放方式。' },
      { name: '平台內版位廣告', desc: '出現在 LINE 相關版位，帶人到網站或活動頁。' + verify + '可用版位與最新規格。' },
    ],
    aiHelp: ['團隊依檔期規劃受眾與投放', '訊息與廣告文案由團隊準備', '好友成長與點擊整理進雲端即時報表'],
    checklist: ['確認已有官方帳號並了解其運作方式', '決定要增加好友還是帶流量', '準備活動與優惠內容', '設計好友加入後的第一則訊息', '決定預算與觀察期'],
    posts: ['ad-budget-planning', 'ad-report-6-metrics', 'ad-performance-5-checks'],
    faqs: [
      { q: 'LINE 廣告的規格與最低預算是多少？', a: '尚未整理確認。' + verify + '請以 LINE 官方說明為準。' },
      { q: '目前有專屬的 LINE 文章嗎？', a: '還沒有，規劃中。你可以先參考預算與報表相關文章。' },
      noAccount,
    ],
    officialName: 'LINE for Business',
    officialUrl: 'https://tw.linebiz.com/',
  },
];
