// @ts-check

import config from './docusaurus.config';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

@type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
//  */
// const sidebars = {
//   tutorialSidebar: [
//     {
//       type: 'category',
//       label: 'Toolbox',
//       collapsed: false,
//       items: [
//         'toolbox-notification',
//       ],
//     },
//   ],
// };

// export default sidebars;


const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: '🔔 Notification',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: '📖 Introduction',
          collapsed: false,
          items: [
            'notification/introduction',
            'notification/quick-start',
          ],
        },

        // Comprendre le produit
        {
          type: 'category',
          label: '🏗️ Architecture',
          collapsed: true,
          items: [
            'notification/architecture',
            'notification/lifecycle',
          ],
        },

        // Installer et configurer
        {
          type: 'category',
          label: '⚙️ Configuration',
          collapsed: true,
          items: [
            'notification/configuration/installation',
            'notification/configuration/email-config',
            'notification/configuration/sms-config',
            'notification/configuration/localisation',
          ],
        },

        // Cas d'usage
        {
          type: 'category',
          label: '📨 Envoi de notifications',
          collapsed: true,
          items: [
            'notification/usage/notification-structure',
            'notification/usage/email',
            'notification/usage/sms',
            'notification/usage/templates',
            'notification/usage/attachments',
            'notification/usage/multiple-recipients',
            'notification/usage/reading-results',
          ],
        },

        // Gestion des erreurs
        {
          type: 'category',
          label: '📊 Résultats et erreurs',
          collapsed: true,
          items: [
            'notification/resultats/statut',
            'notification/resultats/erreur',
            'notification/resultats/limite',
          ],
        },

        // Extension
        {
          type: 'category',
          label: '🧩 Extension',
          collapsed: true,
          items: [
            'notification/extension',
          ],
        },

        // FAQ
        {
          type: 'category',
          label: '❓ FAQ',
          collapsed: true,
          items: [
            'notification/faq',
          ],
        },
      ],
    },
  ],
};


export default sidebars;