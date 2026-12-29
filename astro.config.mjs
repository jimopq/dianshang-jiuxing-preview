import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 正式網域 https://jlab.com.tw（apex）。網站從網域根路徑提供，不設 base。
// 若改網域，請同步修改 src/config/site.ts 的 siteUrl、public/robots.txt 與 public/CNAME。
export default defineConfig({
  site: 'https://jlab.com.tw',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
