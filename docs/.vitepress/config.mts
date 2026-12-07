import {defineConfig} from 'vitepress'

// GitHub Pages はリポジトリ名のサブパス（/backlog-exporter/）で配信されるため
const base = '/backlog-exporter/'

export default defineConfig({
  base,
  cleanUrls: true,
  description: 'Backlog の課題・Wiki・ドキュメントを Markdown でエクスポートする CLI',
  head: [['link', {href: `${base}favicon.svg`, rel: 'icon', type: 'image/svg+xml'}]],
  lang: 'ja-JP',
  lastUpdated: true,
  // docs/ には開発者向けの CONTRIBUTING.md も置いているが、利用者向けのサイトには載せない
  srcExclude: ['CONTRIBUTING.md'],
  themeConfig: {
    docFooter: {next: '次のページ', prev: '前のページ'},
    editLink: {
      pattern: 'https://github.com/ShuntaToda/backlog-exporter/edit/main/docs/:path',
      text: 'このページを GitHub で編集する',
    },
    footer: {
      copyright: 'Copyright © ShuntaToda',
      message: 'MIT License で公開しています',
    },
    lastUpdated: {text: '最終更新'},
    logo: '/favicon.svg',
    nav: [
      {link: '/guide/getting-started', text: 'ガイド'},
      {link: '/commands/', text: 'コマンド'},
      {link: '/reference/output-format', text: 'リファレンス'},
      {link: 'https://www.npmjs.com/package/backlog-exporter', text: 'npm'},
    ],
    outline: {label: 'このページの内容', level: [2, 3]},
    search: {
      options: {
        translations: {
          button: {buttonAriaLabel: '検索', buttonText: '検索'},
          modal: {
            footer: {closeText: '閉じる', navigateText: '移動', selectText: '選択'},
            noResultsText: '見つかりませんでした',
            resetButtonTitle: 'リセット',
          },
        },
      },
      provider: 'local',
    },
    sidebar: [
      {
        items: [
          {link: '/guide/getting-started', text: 'はじめに'},
          {link: '/guide/authentication', text: '認証（API キーと OAuth）'},
          {link: '/guide/oauth-setup', text: 'OAuth の設定手順'},
          {link: '/guide/workflow', text: '定期的に最新化する'},
        ],
        text: 'ガイド',
      },
      {
        items: [
          {link: '/commands/', text: 'コマンド一覧'},
          {link: '/commands/all', text: 'all'},
          {link: '/commands/issue', text: 'issue'},
          {link: '/commands/wiki', text: 'wiki'},
          {link: '/commands/document', text: 'document'},
          {link: '/commands/update', text: 'update'},
          {link: '/commands/prune', text: 'prune'},
          {link: '/commands/login', text: 'login / logout'},
        ],
        text: 'コマンド',
      },
      {
        items: [
          {link: '/reference/output-format', text: '出力形式'},
          {link: '/reference/attachments', text: '添付ファイル'},
          {link: '/reference/configuration', text: '環境変数と設定ファイル'},
          {link: '/reference/troubleshooting', text: 'うまくいかないとき'},
        ],
        text: 'リファレンス',
      },
    ],
    socialLinks: [{icon: 'github', link: 'https://github.com/ShuntaToda/backlog-exporter'}],
  },
  title: 'backlog-exporter',
})
