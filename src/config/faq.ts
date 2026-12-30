import type { Faq } from './seo';
import { facts, company, termsNote, invoiceNote } from './site';

export type FaqStage = 'before' | 'during' | 'after';
export type StagedFaq = Faq & { stage: FaqStage };

/** 全站 FAQ。代客開帳號已確定不提供。 */
export const faqs: StagedFaq[] = [
  {
    stage: 'before',
    q: '廣告代操是什麼？',
    a: '由代操團隊負責廣告規劃、投放與優化，客戶以雲端即時報表查看花費與轉換。',
  },
  {
    stage: 'before',
    q: '不熟悉廣告後台，可以委託嗎？',
    a: '可以。廣告由 J Lab廣告研究所的團隊操作，委託前不必先學會後台。',
  },
  {
    stage: 'before',
    q: '你們的客戶是哪些人？',
    a: `${facts.clients}。`,
  },
  {
    stage: 'before',
    q: '廣告代理商可以合作嗎？',
    a: '可以。代理商來信說明合作需求後，由我們的團隊負責投放與優化。',
  },
  {
    stage: 'before',
    q: '需要多少預算才能開始？',
    a: '預算依產品與目標而定。來信說明現況後，我們會評估是否適合合作。',
  },
  {
    stage: 'before',
    q: 'J Lab廣告研究所會代客開立廣告帳號嗎？',
    a: '不會。本服務不包含代客開立廣告帳號。',
  },
  {
    stage: 'during',
    q: '客戶怎麼看成效？',
    a: '代操期間以雲端即時報表查看花費與轉換。廣告優化由團隊執行。',
  },
  {
    stage: 'during',
    q: 'AI 會自己決定怎麼投放嗎？',
    a: '不會。AI 演算法協助規劃與分析，投放與最終判斷仍由團隊負責。',
  },
  {
    stage: 'during',
    q: '第一方與第三方數據是什麼？',
    a: '第一方數據是廣告帳號內累積的投放與轉換紀錄。第三方數據是平台或外部提供的受眾與成效訊號。團隊會一併參考。',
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
  { id: 'before', title: '合作前' },
  { id: 'during', title: '合作期間' },
  { id: 'after', title: '費用與聯絡' },
];
