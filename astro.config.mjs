import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 【待確認：網域】正式網域尚未決定。
// 這份 repo 是 GitHub Pages 專案站預覽，不是正式網域。
// site 用 Pages 使用者站原點；實際頁面在 base 子路徑下。
// 正式網域決定後，請同步修改此處、src/config/site.ts 的 siteUrl，以及 public/robots.txt。
export default defineConfig({
  site: 'https://jimopq.github.io',
  base: '/dianshang-jiuxing-preview',
  output: 'static',
  integrations: [sitemap()],
});
