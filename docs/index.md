---
layout: home

hero:
  name: backlog-exporter
  text: Backlog を Markdown で手元に
  tagline: 課題・Wiki・ドキュメントをまとめて Markdown ファイルにエクスポートし、差分だけを取り直して最新に保つ CLI です。
  actions:
    - theme: brand
      text: はじめる
      link: /guide/getting-started
    - theme: alt
      text: OAuth の設定手順
      link: /guide/oauth-setup
    - theme: alt
      text: GitHub
      link: https://github.com/ShuntaToda/backlog-exporter

features:
  - title: 課題・Wiki・ドキュメントを一括で
    details: all コマンド 1 つで 3 種類をまとめて取得します。課題はカスタム属性・コメント・親子関係まで、Wiki とドキュメントは階層をそのままディレクトリにします。
    link: /commands/all
  - title: 2 回目からは差分だけ
    details: エクスポートしたフォルダで update を実行すると、前回以降に変わった項目だけを取り直します。Backlog 側で消えたものは prune で揃えられます。
    link: /commands/update
  - title: API キーが無くても使える
    details: v1.4.0 から OAuth 2.0 でのログインに対応しました。自分で登録したアプリで許可するだけで、API キーを発行せずにエクスポートできます。
    link: /guide/authentication
  - title: AI やツールから扱いやすい出力
    details: 本文は決まったマーカーで囲んで出力するので、ほかのツールから本文だけを取り出したり差し替えたりできます。添付画像もローカルのリンクに変換します。
    link: /reference/output-format
---
