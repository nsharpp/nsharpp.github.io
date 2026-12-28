import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import nsharp from './src/grammar/nsharp.tmLanguage.json' with { type: 'json' };

export default defineConfig({
  site: 'https://nsharpp.github.io',
  integrations: [sitemap(), starlight({
    title: 'N#',
    description: 'The official N# language documentation and learning platform.',
    logo: { src: './src/assets/nsharp-mark.svg', alt: '' },
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Tobias30yt/nsharp' }],
    customCss: ['./src/styles/custom.css'],
    editLink: { baseUrl: 'https://github.com/nsharpp/nsharpp.github.io/edit/main/' },
    sidebar: [
      { label: 'Overview', items: [{ label: 'Documentation home', link: '/' }, { label: 'Downloads', slug: 'downloads' }, { label: 'Packages', slug: 'packages' }, { label: 'Publish a package', slug: 'packages/submit' }, { label: 'Glossary', slug: 'glossary' }, { label: 'Release status', slug: 'reference/release-status' }] },
      { label: 'Learn N#', autogenerate: { directory: 'learn' } },
      { label: 'Language reference', autogenerate: { directory: 'reference' } },
      { label: 'Toolchain', autogenerate: { directory: 'tools' } },
    ],
    expressiveCode: { shiki: { langs: [nsharp] } },
    head: [
      { tag: 'meta', attrs: { name: 'theme-color', content: '#101318' } },
      { tag: 'link', attrs: { rel: 'sitemap', href: '/sitemap-index.xml' } },
      { tag: 'script', attrs: { src: '/scripts/lesson-progress.js', type: 'module' } },
      { tag: 'script', attrs: { src: '/scripts/sidebar-toggle.js', type: 'module' } },
    ],
  })],
});
