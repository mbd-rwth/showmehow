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
      { text: 'Blog', link: '/blog/' }
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/guide/introduction' },
            { text: 'Workflow Patterns', link: '/guide/patterns' },
            { text: 'The Three Pillars', link: '/guide/pillars' },
          ]
        },
        {
          text: 'Isolation',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/guide/isolation/overview' },
            { text: 'Iso1 >>> Package Management', link: '/guide/isolation/iso1-package-management' },
            { text: 'Iso2 >>> Containerisation', link: '/guide/isolation/iso2-containerisation' },
            { text: 'Iso3 >>> HPC', link: '/guide/isolation/iso3-hpc' },
            { text: 'Iso4 >>> Automation', link: '/guide/isolation/iso4-automation' },
          ]
        },
        {
          text: 'Interoperation',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/guide/interoperation/overview' },
            { text: 'Int1 >>> Data Formats', link: '/guide/interoperation/int1-data-formats' },
            { text: 'Int2 >>> Location', link: '/guide/interoperation/int2-location' },
            { text: 'Int3 >>> Bandwidth', link: '/guide/interoperation/int3-bandwidth' },
          ]
        },
        {
          text: 'Orchestration',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/guide/orchestration/overview' },
            { text: 'Orch1 >>> Automation', link: '/guide/orchestration/orch1-automation' },
            { text: 'Orch2 >>> Scheduling', link: '/guide/orchestration/orch2-scheduling' },
            { text: 'Orch3 >>> Incremental Execution', link: '/guide/orchestration/orch3-incremental-execution' },
            { text: 'Orch4 >>> Service Processes', link: '/guide/orchestration/orch4-service-processes' },
          ]
        },
      ],
      '/usecases/': [
        {
          text: 'Use Cases',
          items: [
            { text: 'Overview', link: '/usecases/' },
            { text: 'Hemolysis Calibration', link: '/usecases/hemolysis' },
            { text: 'Mass Flow Calibration', link: '/usecases/massflow' },
            { text: 'GPE Benchmarking', link: '/usecases/gpe-benchmarking' },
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

    socialLinks: [],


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
