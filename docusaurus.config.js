// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Toolbox Portal',
  tagline: 'Documentation des bibliothèques Toolbox',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://sarobidyvoni.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: process.env.SITE_BASE_URL || '/toolbox-portal/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'SarobidyVoni', // Usually your GitHub org/user name.
  projectName: 'toolbox-portal', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: false,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
        navbar: {
          title: 'Toolbox Portal',
          logo: {
            alt: 'Toolbox Logo',
            src: 'img/logo1.png',
          },
          items: [
            {
              label: '🔔 Notification',
              to: '/docs/notification/introduction',
              position: 'left',
            },
            {
              type: 'localeDropdown',
              position: 'right',
            },
          ],
        },
     
      footer: {
        style: 'dark',

        links: [
          {
            title: 'PROJET',
            items: [
              {
                label: 'Dépôt Gitlab',
                href: 'https://repository.pulse.mg/gitlab/toolbox-notification.git',
              },
              {
                label: 'Signaler un problème',
                href: 'https://repository.pulse.mg/gitlab/toolbox-notification.git/issues',
              },
            ],
          },
          {
            title: 'RESSOURCES',
            items: [
              {
                label: 'Documentation',
                to: '/docs/notification/introduction',
              },
            ],
          },
        ],

        copyright: `
          <div class="footer-brand">
            <div class="footer-brand-title">Toolbox Portal</div>
            <p>
              La documentation technique des bibliothèques Toolbox développées par Pulse.
            </p>
          </div>

          <div class="footer-legal">
            © ${new Date().getFullYear()} Pulse. Tous droits réservés.
            <br />
            Java™ et OpenJDK™ sont des marques d'Oracle et/ou de ses affiliés.
            Spring Boot® est une marque de VMware LLC et/ou de ses affiliés.
            <br />
            Les autres noms de produits, marques et logos appartiennent à leurs propriétaires respectifs.
          </div>
        `,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
