export const site = {
  name: 'HarryHello',
  github: 'HarryHello',
  url: 'https://harryhello.github.io',
  // Comments use giscus (GitHub Discussions). They stay hidden until
  // `categoryId` is filled in; see README.md for the two setup steps.
  giscus: {
    repo: 'HarryHello/harryhello.github.io',
    repoId: 'R_kgDOWLnxRA',
    category: 'Comments',
    categoryId: '',
  },
} as const;

export const githubUrl = (repo?: string) =>
  repo ? `https://github.com/${site.github}/${repo}` : `https://github.com/${site.github}`;
