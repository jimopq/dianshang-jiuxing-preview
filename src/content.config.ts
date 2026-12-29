import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['新手入門', 'Meta 廣告', 'Google 廣告', '素材與文案', 'AI 工具']),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('J Lab廣告研究所編輯部'),
    cover: z.string(),
    coverAlt: z.string(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // true 時畫面顯示【待確認：發布日期】黃色標籤
    dateTbd: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, news };
