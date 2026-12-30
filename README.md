# J Lab廣告研究所官方網站（第一版）

廣告代操服務的官網。使用 Astro 靜態輸出（`output: 'static'`）、Markdown + Content Collections、純 CSS。2026-12-15 起改為全程代操：不提供自助投廣、不提供代客開帳號。可寫上網站的事實只有操作經驗 10 年以上、客戶以大型客戶為主、歡迎廣告代理商合作。`J-Lab廣告研究所-官網規劃.md` 開頭有改版說明，下文若與網站衝突，以網站現文為準。

> 正式網域為 **https://jlab.com.tw**（apex）。Astro `site` 為 `https://jlab.com.tw`，網站從網域根路徑提供。`www.jlab.com.tw` 在 GitHub Pages 設定 apex 自訂網域且 DNS 正確時會自動轉到 apex。報表系統在 `reports.jlab.com.tw`，不在此 repo。

先前 GitHub Pages 預覽網址為 `https://jimopq.github.io/dianshang-jiuxing-preview/`（base `/dianshang-jiuxing-preview`，並帶 noindex）。

## 本機開發與預覽

```bash
npm install          # 安裝相依套件
npm run dev          # 本機開發（http://localhost:4321）
npm run build        # 建置靜態網站到 dist/
npm run preview      # 預覽建置結果
```

## 如何新增文章

在 `src/content/blog/` 新增一個 `.md` 檔，檔名即網址（`/blog/<檔名>`）。Frontmatter 範例：

```md
---
title: 文章標題
description: 一～兩句摘要，同時作為 meta description
category: 新手入門   # 新手入門 | Meta 廣告 | Google 廣告 | 素材與文案 | AI 工具
pubDate: 2026-12-15
updatedDate: 2026-12-20   # 選填
author: J Lab廣告研究所編輯部
cover: /covers/your-cover.svg   # 放在 public/covers/
coverAlt: 封面圖替代文字
draft: false   # true 則不會出現在列表與建置結果
---

## 第一個小標（會自動產生目錄）

內文……
```

- 目錄由 `##`（h2）小標自動產生；結尾行動呼籲區塊由文章版型自動加上。
- 不確定的平台規則請用「⚠️ 需要查證」標註，並在文末「參考來源」放官方連結。
- 新增分類需同時修改 `src/content.config.ts` 與 `src/config/site.ts`。
- 封面佔位圖由 `scripts/gen-covers.mjs` 產生（自製簡單 SVG）。

## 專案結構

```
astro.config.mjs        站點設定（site 為 https://jlab.com.tw）
public/                 robots.txt、CNAME、favicon、logo、og-default.jpg、covers/（封面圖）
scripts/gen-covers.mjs  產生封面佔位 SVG
src/config/site.ts      全站設定與所有【待確認】項目（集中在此）
src/content.config.ts   文章 collection 與 schema
src/content/blog/       10 篇知識文章（Markdown）
src/content/news/       最新消息（Markdown）
src/layouts/Base.astro  共用版型（SEO、導覽、頁尾、追蹤碼註解佔位）
src/components/         Todo 黃色標籤、PostCard、CtaButtons
src/pages/              index、features、pricing、faq、contact、404、blog/
src/styles/global.css   全站樣式（色碼變數在 :root）
```

## 頁面清單（共 44 頁）

- 首頁 `/`、`/features`、`/pricing`、`/faq`、`/contact`、404
- 代操服務：`/services`、`/services/managed`（廣告代操）、`/services/creative`、`/services/ad-checkup`。價格皆【待確認】
- 代操能力（團隊使用，不是客戶自助工具）：`/ai-tools`、`/ai-tools/ad-planner`、`/copywriter`、`/reports`（客戶可看的雲端即時報表）、`/balance-alert`（團隊監控）
- 代理商合作：`/agency`
- 平台廣告指南：`/platforms`、`/platforms/meta`、`/google`、`/tiktok`、`/line`
- 知識文章：`/blog`（精選、最新、分類）、`/blog/[slug]`（含上下篇與相關文章）、`/blog/category/[beginner|meta|google|creative|ai]`
- 其他：`/about`、`/app`（客戶成效查看說明，無登入，已從主導覽拿下）、`/news`、`/news/[slug]`、`/resources`、`/privacy`、`/terms`（佔位草稿）

各頁資料集中在 `src/config/`：`ai-tools.ts`、`platforms.ts`、`addons.ts`、`faq.ts`、`site.ts`（導覽、頁尾、待確認標籤、公司資訊）。
所有頁面都有 title、description、canonical、OG／Twitter，並進 sitemap；FAQ 頁與有 FAQ 的頁面含 FAQPage JSON-LD，下層頁與文章含 BreadcrumbList JSON-LD（由 `Base.astro` 的 `breadcrumbs` 屬性產生）。

## 如何新增最新消息

在 `src/content/news/` 新增 `.md`：

```md
---
title: 標題
description: 摘要
pubDate: 2026-12-20
dateTbd: false   # true 時畫面顯示【待確認：發布日期】
draft: false
---
```

文章 frontmatter 另有選填 `featured: true`，會出現在 `/blog` 與首頁的精選區。

## 待確認清單

畫面上以黃色「【待確認】」標籤顯示，設定集中於 `src/config/site.ts`。

| 項目 | 目前狀態 | 修改位置 |
| --- | --- | --- |
| 網域 | 正式網域 `https://jlab.com.tw`，從根路徑提供 | `astro.config.mjs`、`site.ts`、`public/robots.txt`、`public/CNAME` |
| 方案與價格 | 顯示「方案洽詢」，不含任何價格；方案名稱為草稿 | `src/pages/pricing.astro` |
| 代客開帳號 | 已確定不提供，不再標成可洽詢 | `src/config/faq.ts`、各服務頁 |
| 發票 | 尚未決定，不承諾 | `site.ts` 的 `TODO.invoice` |
| 廣告費支付／儲值 | 尚未決定，不承諾代收或儲值 | `site.ts` 的 `TODO.adSpend` |
| 部署位置 | GitHub Pages（GitHub Actions workflow）。自訂網域需在 repo Settings > Pages 設定；未裝任何 adapter | `.github/workflows/pages.yml`、`public/CNAME` |
| 主色 | 炭黑 `#2E2E2E`、暖灰白 `#F5F5F3`、白、金色 `#F2C94C`／`#D9A91F`；logo 為 J lab. 字標 | `src/styles/global.css`、`public/logo.png` |
| 諮詢表單接收方式 | action 留空，不會送出 | `site.ts` 的 `formAction`、`contact.astro` |
| LINE 官方帳號連結 | `href="#"` | `site.ts` 的 `lineUrl` |
| 首頁行動呼籲 | 已定為「預約代操諮詢」 | `site.ts` 的 `ctaConsult` |
| GA4／Meta Pixel | 僅在 `Base.astro` 留註解，無任何 ID | `src/layouts/Base.astro` |
| 優先產業 | 未決定 | — |
| 代操範圍與價格 | 服務方式已定為全程代操；價格、是否可單買素材或健檢，仍為方案洽詢 | `src/config/addons.ts`、`pricing.astro` |
| 官方夥伴資格／客戶 logo | 首頁與 /about 為佔位，未宣稱任何認證 | `index.astro`、`about.astro` |
| 團隊成員、客戶案例 | 佔位 | `about.astro` |
| 公司資訊（名稱、Email、統編） | 已填入：境勻國際有限公司、統一編號 90680295、Email `service@jj-smarthome.com`（聯絡資訊做成 mailto） | `site.ts` 的 `company` |
| 公司地址、電話 | 尚未提供，公司資訊區塊先隱藏這兩列；在 `company.address` / `company.phone` 填入後會自動顯示 | `site.ts` 的 `company` |
| 隱私權政策、服務條款 | 佔位草稿【待確認：需法務確認】 | `privacy.astro`、`terms.astro` |
| 最新消息發布日期 | 佔位消息標【待確認：發布日期】 | `src/content/news/` |
| 客戶查看報表的入口 | /ai-tools/reports、/app 標【待確認：客戶查看報表的入口】，沒有登入 | `site.ts` 的 `TODO.portal` |
| 方案功能比較表 | 規劃草稿，不含價格 | `pricing.astro` |
| 平台指南中的廣告類型與規則 | 標「⚠️ 需要查證」；LINE 官方網址為待核對 | `platforms.ts` |
| 文章官方來源連結 | 僅放官方說明中心首頁，標【待確認：補上確切官方文章連結】 | `src/content/blog/*.md` |
| 稅務文章 | 第 7 篇 `card-payment-vs-agency-topup.md` 上線前請會計師確認 | 同左 |
| OG 預設圖 | `public/og-default.jpg`（含 J Lab廣告研究所品牌與代操定位） | `public/og-default.jpg` |

另：文章中的平台規格、政策、稅務說明皆標「⚠️ 需要查證」，發布前請對照官方來源逐項核實。
