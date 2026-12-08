export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const htmlLang: Record<Locale, string> = { en: 'en', zh: 'zh-CN' };
export const localeName: Record<Locale, string> = { en: 'EN', zh: '中文' };
export const otherLocale = (lang: Locale): Locale => (lang === 'en' ? 'zh' : 'en');

export const isLocale = (value: string | undefined): value is Locale =>
  locales.includes(value as Locale);

export const ui = {
  en: {
    'site.description':
      'HarryHello: computer science student building native macOS tools, browser extensions and Minecraft software.',
    'nav.label': 'Main',
    'nav.projects': 'Projects',
    'nav.writing': 'Writing',
    'nav.language': 'Language',
    'skip': 'Skip to content',
    'home.lede':
      'Computer science student building native macOS tools, browser extensions and Minecraft software.',
    'home.tools': 'Languages and tools',
    'home.projects': 'Projects',
    'home.profile': 'Profile',
    'home.writing': 'Writing',
    'home.allProjects': 'All projects',
    'home.allWriting': 'All writing',
    'home.contact': 'Contact',
    'status.released': 'Released',
    'status.alpha': 'Alpha',
    'status.in-development': 'In development',
    'projects.title': 'Projects',
    'projects.intro':
      'Things I have built or am building now. Coursework and older experiments are on GitHub.',
    'projects.more': 'Everything else on GitHub',
    'project.status': 'Status',
    'project.stack': 'Built with',
    'project.started': 'Started',
    'project.source': 'Source',
    'project.links': 'Links',
    'project.back': 'All projects',
    'writing.title': 'Writing',
    'writing.intro': 'Notes on things I build and learn.',
    'writing.empty': 'Nothing published in English yet.',
    'writing.rss': 'RSS feed',
    'post.minutes': (n: number) => `${n} min read`,
    'post.onlyIn': 'This post is only available in English.',
    'post.translation': 'Read in Chinese',
    'post.back': 'All writing',
    'post.comments': 'Comments',
    'footer.grid': 'Show grid',
    'footer.gridHint': 'or press G',
    'footer.source': 'Site source',
    'notFound.title': 'Page not found',
    'notFound.body': 'Nothing lives at this address. It may have moved, or the link has a typo.',
    'notFound.home': 'Go to the home page',
  },
  zh: {
    'site.description': 'HarryHello：计算机专业学生，写原生 macOS 工具、浏览器扩展和 Minecraft 相关软件。',
    'nav.label': '主导航',
    'nav.projects': '项目',
    'nav.writing': '文章',
    'nav.language': '语言',
    'skip': '跳到正文',
    'home.lede': '计算机专业学生。写原生 macOS 工具、浏览器扩展和 Minecraft 相关软件。',
    'home.tools': '语言与工具',
    'home.projects': '项目',
    'home.profile': '简介',
    'home.writing': '文章',
    'home.allProjects': '全部项目',
    'home.allWriting': '全部文章',
    'home.contact': '联系',
    'status.released': '已发布',
    'status.alpha': 'Alpha',
    'status.in-development': '开发中',
    'projects.title': '项目',
    'projects.intro': '做完的和正在做的项目。课程作业和早期的练手项目在 GitHub 上。',
    'projects.more': 'GitHub 上的其他仓库',
    'project.status': '状态',
    'project.stack': '技术栈',
    'project.started': '开始于',
    'project.source': '源代码',
    'project.links': '链接',
    'project.back': '全部项目',
    'writing.title': '文章',
    'writing.intro': '关于我做的东西和学到的东西。',
    'writing.empty': '还没有中文文章。',
    'writing.rss': 'RSS 订阅',
    'post.minutes': (n: number) => `约 ${n} 分钟`,
    'post.onlyIn': '这篇文章只有中文版。',
    'post.translation': '阅读英文版',
    'post.back': '全部文章',
    'post.comments': '评论',
    'footer.grid': '显示网格',
    'footer.gridHint': '或按 G 键',
    'footer.source': '网站源码',
    'notFound.title': '页面不存在',
    'notFound.body': '这个地址下没有内容。页面可能已经移动，或者链接有误。',
    'notFound.home': '回到首页',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations<L extends Locale>(lang: L) {
  return <K extends UiKey>(key: K): (typeof ui)[L][K] => ui[lang][key];
}

export const localePaths = () => locales.map((lang) => ({ params: { lang } }));

/** ISO-style date: 2026-12-08. Used in both languages. */
export const formatDate = (date: Date) => date.toISOString().slice(0, 10);
export const formatMonth = (date: Date) => date.toISOString().slice(0, 7);
