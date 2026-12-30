import type { Faq } from './seo';
import { facts, company, termsNote, invoiceNote } from './site';

export type FaqStage = 'before' | 'during' | 'after';
export type StagedFaq = Faq & { stage: FaqStage };

/** 全站 FAQ。代客開帳號已確定不提供。 */
export const faqs: StagedFaq[] = [
  {
    stage: 'before',
    q: '廣告代操是什麼？',
    a: `廣告代操，就是把想怎麼投、實際投放、看數字、再調整，交給一個團隊來做。J Lab廣告研究所會替客戶規劃、投放與優化，並用雲端即時報表讓你看成效。${facts.years}，${facts.clients}。`,
  },
  {
    stage: 'before',
    q: '我自己不會操作廣告後台，可以委託嗎？',
    a: '可以。廣告由 J Lab廣告研究所的團隊代為操作。你不需要自己當投放人員，也不需要先學會後台。',
  },
  {
    stage: 'before',
    q: '你們的客戶是哪些人？',
    a: `${facts.clients}。客戶名稱、產業名單、logo 與客戶數量，需取得授權後才會公開。`,
  },
  {
    stage: 'before',
    q: '廣告代理商可以合作嗎？',
    a: '歡迎。代理商可來信洽詢，由 J Lab廣告研究所的團隊負責投放與優化。',
  },
  {
    stage: 'before',
    q: '需要多少預算才能開始？',
    a: '預算取決於產品與目標。歡迎來信說明現況，我們會協助評估是否適合。',
  },
  {
    stage: 'before',
    q: 'J Lab廣告研究所會代客開立廣告帳號嗎？',
    a: '不會。J Lab廣告研究所不提供代客開帳號，也不代開廣告帳號，這不是可洽詢的服務項目。',
  },
  {
    stage: 'during',
    q: '客戶怎麼看成效？',
    a: '代操期間以專業雲端即時報表讓客戶查看成效。本站沒有登入功能。報表是用來掌握狀況，廣告調整仍由團隊執行。',
  },
  {
    stage: 'during',
    q: 'AI 會自己決定怎麼投放嗎？',
    a: '不會取代團隊。AI 演算法用來協助規劃與優化，投放仍由 J Lab廣告研究所的團隊負責操作與判斷。',
  },
  {
    stage: 'during',
    q: '第一方與第三方數據是什麼？',
    a: '第一方數據，是你自己廣告帳號與相關資料裡累積的結果。第三方數據，是平台或外部能提供的訊號。團隊會一起參考，再判斷受眾與調整方向。',
  },
  {
    stage: 'after',
    q: '可以開發票嗎？',
    a: invoiceNote,
  },
  {
    stage: 'after',
    q: '費用怎麼算？',
    a: `費用${termsNote}`,
  },
  {
    stage: 'after',
    q: '廣告費怎麼支付？',
    a: `廣告費的支付方式${termsNote}`,
  },
  {
    stage: 'after',
    q: 'J Lab廣告研究所的營運公司是誰？',
    a: `J Lab廣告研究所由${company.name}營運，統一編號 ${company.taxId}。`,
  },
  {
    stage: 'after',
    q: '如何用 Email 聯絡？',
    a: `客服與商務洽詢請來信 ${company.email}。`,
  },
];

export const faqStages: { id: FaqStage; title: string }[] = [
  { id: 'before', title: '開始之前' },
  { id: 'during', title: '合作進行中' },
  { id: 'after', title: '費用與聯絡' },
];
