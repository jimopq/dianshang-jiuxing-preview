// 產生簡單 SVG 封面佔位圖（自製，無外部圖片）。執行：node scripts/gen-covers.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const covers = [
  ['first-facebook-ad-checklist', '#0f766e', '準備清單'],
  ['ad-budget-planning', '#b45309', '預算'],
  ['google-search-ads-for-ecommerce', '#1d4ed8', '搜尋'],
  ['ad-report-6-metrics', '#7c3aed', '數字'],
  ['fb-ig-creative-sizes', '#be185d', '尺寸'],
  ['meta-business-assets-permissions', '#0e7490', '權限'],
  ['card-payment-vs-agency-topup', '#475569', '付款'],
  ['ai-ad-copywriting-prompts', '#15803d', 'AI'],
  ['tiktok-ads-preparation', '#111827', '短影音'],
  ['ad-performance-5-checks', '#b91c1c', '檢查'],
];

mkdirSync('public/covers', { recursive: true });
for (const [slug, color, word] of covers) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img">
  <rect width="1200" height="675" fill="${color}"/>
  <circle cx="1020" cy="140" r="220" fill="#fff" fill-opacity=".10"/>
  <circle cx="160" cy="600" r="260" fill="#fff" fill-opacity=".08"/>
  <rect x="120" y="250" width="120" height="14" rx="7" fill="#fff" fill-opacity=".7"/>
  <text x="120" y="400" font-family="'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif" font-size="140" font-weight="800" fill="#fff">${word}</text>
  <text x="120" y="500" font-family="'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif" font-size="40" fill="#fff" fill-opacity=".85">電商救星 知識文章（封面佔位圖）</text>
</svg>
`;
  writeFileSync(`public/covers/${slug}.svg`, svg);
}

writeFileSync(
  'public/og-default.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#0f766e"/><text x="100" y="320" font-family="'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif" font-size="120" font-weight="800" fill="#fff">電商救星</text><text x="100" y="420" font-family="'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif" font-size="44" fill="#fff">自己投廣告，也可以投得有方法</text></svg>\n`,
);
console.log('done');
