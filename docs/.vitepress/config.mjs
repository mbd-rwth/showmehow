import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'SHOWME.how',
  description: 'Isolation · Interoperation · Orchestration — Reusable heterogenous computational workflows.',
  base: '/showmehow/',
  head: [
    ['link', { rel: 'icon', href: '/logo.png', type: 'image/png' }],
    ['meta', { name: 'theme-color', content: '#003366' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', {
      href: 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Outfit:wght@300;400;500;600;700;800&display=swap',
      rel: 'stylesheet'
    }]
  ],

  appearance: true,  // enables dark/light toggle

  themeConfig: {
    logo: {
      light: '/logo_mbd_rgb.png',
      dark: '/logo_mbd_light.png'
    },
    siteTitle: 'SHOWME.how',

    nav: [
      { text: 'Guide', link: '/guide/introduction' },
      { text: 'Use Cases', link: '/usecases/' },
      { text: 'Blog', link: '/blog/' },
      {
        text: 'GitHub',
        link: 'https://github.com/thealanjason/showmehow',
        target: '_blank'
      }
    ],

    sidebar: {
      '/guide/': [
        {
          text: '🚀 Getting Started',
          items: [
            { text: 'Introduction', link: '/guide/introduction' },
            { text: 'The Three Pillars', link: '/guide/pillars' },
            { text: 'Quickstart', link: '/guide/quickstart' },
          ]
        },
        {
          text: '📦 Isolation',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/guide/isolation/overview' },
            { text: 'Conda / Mamba', link: '/guide/isolation/conda' },
            { text: 'Docker', link: '/guide/isolation/docker' },
            { text: 'Apptainer / Singularity', link: '/guide/isolation/apptainer' },
          ]
        },
        {
          text: '🔗 Interoperation',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/guide/interoperation/overview' },
            { text: 'Data Interchange Formats', link: '/guide/interoperation/formats' },
            { text: 'Data Exchange Protocols', link: '/guide/interoperation/protocols' },
            { text: 'Defining I/O Interfaces', link: '/guide/interoperation/interfaces' },
          ]
        },
        {
          text: '🎼 Orchestration',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/guide/orchestration/overview' },
            { text: 'Key Concepts', link: '/guide/orchestration/concepts' },
            { text: 'Nextflow', link: '/guide/orchestration/nextflow' },
            { text: 'Snakemake', link: '/guide/orchestration/snakemake' },
          ]
        },
      ],
      '/usecases/': [
        {
          text: 'Use Cases',
          items: [
            { text: 'Overview', link: '/usecases/' },
            { text: 'Sensitivity Analysis (Cryosphere)', link: '/usecases/usecase6' },
            { text: 'GP Emulator Benchmarking', link: '/usecases/gp-emulators' },
          ]
        }
      ],
      '/blog/': [
        {
          text: 'Blog',
          items: [
            { text: 'All Posts', link: '/blog/' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/thealanjason/showmehow' }
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'SHOWME.how — Open Science for Engineering'
    },

    editLink: {
      pattern: 'https://github.com/thealanjason/showmehow/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    search: {
      provider: 'local'
    }
  }
})
