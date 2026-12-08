import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@/i18n/ui';

/** Splits an entry id like "en/hello-world" into its locale and slug. */
export function splitId(id: string): { lang: Locale; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Locale, slug: rest.join('/') };
}

const showDrafts = import.meta.env.DEV;

export async function getPosts(lang?: Locale) {
  const posts = await getCollection('blog', (entry) => {
    if (entry.data.draft && !showDrafts) return false;
    return lang ? splitId(entry.id).lang === lang : true;
  });
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects(lang?: Locale) {
  const projects = await getCollection('projects', (entry) =>
    lang ? splitId(entry.id).lang === lang : true,
  );
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export const postUrl = (entry: CollectionEntry<'blog'>) => {
  const { lang, slug } = splitId(entry.id);
  return `/${lang}/blog/${slug}/`;
};

export const projectUrl = (entry: CollectionEntry<'projects'>) => {
  if (entry.data.homepage) return entry.data.homepage;
  const { lang, slug } = splitId(entry.id);
  return `/${lang}/projects/${slug}/`;
};

/** Rough reading time: ~220 English words or ~450 Chinese characters per minute. */
export function readingMinutes(body: string | undefined, lang: Locale) {
  if (!body) return 1;
  const text = body.replace(/```[\s\S]*?```/g, '').replace(/<[^>]+>/g, '');
  const count =
    lang === 'zh'
      ? (text.match(/[\u4e00-\u9fff]/g) ?? []).length / 450 +
        (text.match(/[A-Za-z]+/g) ?? []).length / 220
      : (text.match(/\S+/g) ?? []).length / 220;
  return Math.max(1, Math.round(count));
}
