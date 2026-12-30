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
- 不確定的平台規則請改寫成一般說明，並引導讀者對照官方文件。
- 新增分類需同時修改 `src/content.config.ts` 與 `src/config/site.ts`。
- 封面圖由 `scripts/gen-covers.mjs` 產生（自製簡單 SVG）。

## 專案結構

```
astro.config.mjs        站點設定（site 為 https://jlab.com.tw）
public/                 robots.txt、CNAME、favicon、logo、og-default.jpg、covers/（封面圖）
scripts/gen-covers.mjs  產生封面 SVG
src/config/site.ts      全站設定、公司資訊、諮詢 mailto
src/content.config.ts   文章 collection 與 schema
src/content/blog/       10 篇知識文章（Markdown）
src/content/news/       最新消息（Markdown）
src/layouts/Base.astro  共用版型（SEO、導覽、頁尾）
src/components/         PostCard、CtaButtons、ReportDemo、WorkflowSteps
src/pages/              index、features、pricing、faq、contact、404、blog/
src/styles/global.css   全站樣式（色碼變數在 :root）
```

## 頁面清單（共 44 頁）

- 首頁 `/`、`/features`、`/pricing`、`/faq`、`/contact`、`/store-tools`、404
- 代操服務：`/services`、`/services/managed`（廣告代操）、`/services/creative`、`/services/ad-checkup`。費用依雙方另行確認的合約或報價單為準
- 代操能力（團隊使用）：`/ai-tools`、`/ai-tools/ad-planner`、`/copywriter`、`/reports`（客戶可看的雲端即時報表）、`/balance-alert`（團隊監控）
- 代理商合作：`/agency`
- 平台廣告指南：`/platforms`、`/platforms/meta`、`/google`、`/tiktok`、`/line`
- 知識文章：`/blog`（精選、最新、分類）、`/blog/[slug]`（含上下篇與相關文章）、`/blog/category/[beginner|meta|google|creative|ai]`
- 其他：`/about`、`/app`（客戶成效查看說明，無登入，已從主導覽拿下）、`/news`、`/news/[slug]`、`/resources`、`/privacy`、`/terms`

各頁資料集中在 `src/config/`：`ai-tools.ts`、`platforms.ts`、`addons.ts`、`faq.ts`、`site.ts`、`workflow.ts`、`store-tools.ts`（導覽、頁尾、公司資訊、工作方式、合作流程與開店神器方案）。開店神器方案預設顯示「方案洽詢」，由 `showStoreToolsPrices` 控制。
所有頁面都有 title、description、canonical、OG／Twitter，並進 sitemap；FAQ 頁與有 FAQ 的頁面含 FAQPage JSON-LD，下層頁與文章含 BreadcrumbList JSON-LD（由 `Base.astro` 的 `breadcrumbs` 屬性產生）。

## 如何新增最新消息

在 `src/content/news/` 新增 `.md`：

```md
---
title: 標題
description: 摘要
pubDate: 2026-12-20
dateTbd: false
draft: false
---
```

文章 frontmatter 另有選填 `featured: true`，會出現在 `/blog` 的精選區。首頁精選目前固定取報表、成效檢查與搜尋廣告三篇。

## 聯絡方式

諮詢目前以來信為準：`/contact` 提供預填主旨與內容範本的 mailto，代理商合作另有主旨。公司地址與電話若之後提供，填入 `src/config/site.ts` 的 `company.address` / `company.phone` 後會自動顯示。
