import { defineConfig } from 'vitepress'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const zavetGrammar = JSON.parse(
  readFileSync(resolve(__dirname, 'zavet.tmLanguage.json'), 'utf-8')
)

export default defineConfig({
  base: '/docs/',
  lang: 'ru-RU',
  title: 'Завет',
  description: 'Язык программирования на библейском русском — полная документация',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/docs/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#141414' }]
  ],

  markdown: {
    languages: [zavetGrammar],
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    }
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Завет',

    nav: [
      { text: 'Руководство', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: 'Справочник', link: '/reference/syntax', activeMatch: '/reference/' },
      { text: 'Примеры', link: '/examples/', activeMatch: '/examples/' },
      {
        text: 'v1.1.0',
        items: [
          { text: 'Принципы языка', link: '/about/principles' },
          { text: 'Журнал изменений', link: '/about/changelog' },
          { text: 'Репозиторий языка', link: 'https://github.com/zavet-lang/zavet' }
        ]
      }
    ],

    sidebar: [
      {
        text: 'Руководство',
        collapsed: false,
        items: [
          { text: 'Начало работы', link: '/guide/getting-started' },
          { text: 'Основы языка', link: '/guide/language' },
          { text: 'Слова и образы', link: '/guide/functions-and-classes' },
          { text: 'Ошибки, тесты и модули', link: '/guide/errors-tests-modules' },
          { text: 'Особенности и безопасность', link: '/guide/features' }
        ]
      },
      {
        text: 'Справочник',
        collapsed: false,
        items: [
          { text: 'Краткий синтаксис', link: '/reference/syntax' },
          { text: 'Встроенные слова', link: '/reference/builtins' },
          { text: 'Стандартная библиотека', link: '/reference/stdlib' },
          { text: 'Модуль «окно»', link: '/reference/window' },
          { text: 'Инструменты и CLI', link: '/reference/tools' },
          { text: 'Стиль кода', link: '/reference/style' }
        ]
      },
      {
        text: 'Примеры',
        collapsed: false,
        items: [
          { text: 'Галерея примеров', link: '/examples/' }
        ]
      },
      {
        text: 'О языке',
        collapsed: false,
        items: [
          { text: 'Принципы Завета', link: '/about/principles' },
          { text: 'Журнал изменений', link: '/about/changelog' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/zavet-lang/zavet' }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Поиск',
            buttonAriaLabel: 'Поиск по документации'
          },
          modal: {
            displayDetails: 'Показать подробности',
            resetButtonTitle: 'Сбросить поиск',
            backButtonTitle: 'Закрыть поиск',
            noResultsText: 'Ничего не найдено по запросу',
            footer: {
              selectText: 'выбрать',
              selectKeyAriaLabel: 'Ввод',
              navigateText: 'перемещаться',
              navigateUpKeyAriaLabel: 'Стрелка вверх',
              navigateDownKeyAriaLabel: 'Стрелка вниз',
              closeText: 'закрыть',
              closeKeyAriaLabel: 'Escape'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: 'На этой странице'
    },

    docFooter: {
      prev: 'Предыдущая',
      next: 'Следующая'
    },

    editLink: {
      pattern: 'https://github.com/zavet-lang/docs/edit/main/docs/:path',
      text: 'Редактировать эту страницу на GitHub'
    },

    lastUpdated: {
      text: 'Обновлено'
    },

    darkModeSwitchLabel: 'Оформление',
    lightModeSwitchTitle: 'Переключить на светлую тему',
    darkModeSwitchTitle: 'Переключить на тёмную тему',
    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Наверх',

    footer: {
      message: 'Распространяется под лицензией MIT.',
      copyright: '© Завет · Файлы <code>.молитва</code>'
    }
  }
})
