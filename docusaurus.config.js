// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// See: https://docusaurus.io/docs/api/docusaurus-config

const {themes} = require('prism-react-renderer');
const lightTheme = themes.github;
const darkTheme = themes.dracula;

// Repo: https://github.com/michaelcarnes-dev/docusaurus-demo
// Published at: https://michaelcarnes-dev.github.io/docusaurus-demo/
const organizationName = 'michaelcarnes-dev';
const projectName = 'docusaurus-demo';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Docusaurus Demo',
  tagline: 'A basic Docusaurus site deployed to GitHub Pages',
  favicon: 'img/favicon.svg',

  // Production URL of your site.
  url: `https://${organizationName}.github.io`,
  // Path under which the site is served. For a project page this is "/<repo>/".
  baseUrl: `/${projectName}/`,

  // GitHub Pages deployment config.
  organizationName,
  projectName,
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: `https://github.com/${organizationName}/${projectName}/tree/main/`,
        },
        // The blog plugin is repurposed as a changelog: it reads from the
        // `changelog/` folder and is served at `/changelog`.
        blog: {
          path: 'changelog',
          routeBasePath: 'changelog',
          blogTitle: 'Changelog',
          blogDescription: 'Release notes and notable changes to Docusaurus Demo',
          blogSidebarTitle: 'All releases',
          blogSidebarCount: 'ALL',
          // Oldest entries first (Docusaurus defaults to 'descending').
          sortPosts: 'ascending',
          showReadingTime: false,
          editUrl: `https://github.com/${organizationName}/${projectName}/tree/main/`,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        // Builds a static, offline search index at build time — no external
        // service needed. Search only works in a production build, not `npm start`.
        hashed: true,
        // The changelog is the blog plugin (folder `changelog/`, served at
        // /changelog); point both the route and the source dir at it so the
        // entries get indexed.
        indexBlog: true,
        blogRouteBasePath: '/changelog',
        blogDir: 'changelog',
        language: ['en'],
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Docusaurus Demo',
        logo: {
          alt: 'Docusaurus Demo Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Docs',
          },
          {to: '/changelog', label: 'Changelog', position: 'left'},
          {
            href: `https://github.com/${organizationName}/${projectName}`,
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Introduction',
                to: '/docs/intro',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Changelog',
                to: '/changelog',
              },
              {
                label: 'GitHub',
                href: `https://github.com/${organizationName}/${projectName}`,
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Docusaurus Demo. Built with Docusaurus.`,
      },
      prism: {
        theme: lightTheme,
        darkTheme: darkTheme,
      },
    }),
};

module.exports = config;
