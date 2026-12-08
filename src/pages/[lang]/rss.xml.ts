import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { localePaths, useTranslations, type Locale } from '@/i18n/ui';
import { getPosts, postUrl } from '@/lib/content';

export const getStaticPaths = localePaths;

export async function GET(context: APIContext) {
  const lang = context.params.lang as Locale;
  const t = useTranslations(lang);
  const posts = await getPosts(lang);

  return rss({
    title: 'HarryHello',
    description: t('site.description'),
    site: context.site ?? 'https://harryhello.github.io',
    customData: `<language>${lang === 'zh' ? 'zh-cn' : 'en'}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postUrl(post),
    })),
  });
}
