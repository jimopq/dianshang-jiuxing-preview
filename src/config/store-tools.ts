/**
 * 開店神器頁的方案資料。
 * showStoreToolsPrices 為唯一開關：預設 false，畫面與 /pricing 一樣顯示「方案洽詢」。
 * 公開價格前不要把金額寫進這個檔。
 */
import { company } from './site';

export const showStoreToolsPrices = false;

export type StoreToolsPlan = {
  name: string;
  summary: string;
  setupFee?: string;
  monthlyFee?: string;
  monthlyNote?: string;
};

export const storeToolsPlans: StoreToolsPlan[] = [
  {
    name: '創始方案',
    summary: '限量名額，需同意提供使用數據與案例分享。',
  },
  {
    name: '標準方案',
    summary: '內容同創始方案，無案例交換條件。',
  },
  {
    name: '預約＋廣告代操',
    summary: '標準方案加上廣告代操。廣告代操費另洽。',
  },
];

export const storeToolsFeeNote = 'LINE 官方帳號訊息費由店家自付。';

function mailtoHref(subject: string, body: string): string {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** 開店神器洽詢：預填主旨與內容範本 */
export const storeToolsMailto = mailtoHref(
  '開店神器洽詢',
  ['店名：', '產業：', '服務人數：', '目前怎麼接預約：', '是否需要廣告：', '', '其他想說明的內容：', ''].join('\n'),
);

export function planShowsPrices(plan: StoreToolsPlan): boolean {
  return Boolean(showStoreToolsPrices && plan.setupFee && plan.monthlyFee);
}
