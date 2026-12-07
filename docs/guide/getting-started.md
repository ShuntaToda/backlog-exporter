# はじめに

backlog-exporter は、Backlog の課題・Wiki・ドキュメントをローカルに Markdown ファイルとして書き出すコマンドラインツールです。

- **課題**：カスタム属性・コメント・親子関係・添付ファイルを含めて書き出します
- **Wiki**：階層構造をディレクトリとして再現します
- **ドキュメント**：ツリー構造をディレクトリとして再現します
- **差分更新**：2 回目以降は、前回から変わった項目だけを取り直します

## 必要なもの

- Node.js 22 以上
- エクスポートしたい Backlog スペースの **ドメイン**（例：`example.backlog.jp`）
- **プロジェクトキー**（例：`PROJECT_KEY`）または数値のプロジェクト ID
- **認証情報**：API キー、または OAuth でのログイン（[認証](./authentication) を参照）

## インストール

```sh
npm install -g backlog-exporter
backlog-exporter --version
```

インストールせずに `npx backlog-exporter <コマンド>` として実行することもできます。

## 最初のエクスポート

API キーを使う場合の例です。OAuth を使う場合は、先に [OAuth の設定手順](./oauth-setup) で `login` を済ませ、`--apiKey` を付けずに実行します。

```sh
backlog-exporter all \
  --domain example.backlog.jp \
  --projectIdOrKey PROJECT_KEY \
  --apiKey YOUR_API_KEY \
  --output ./backlog-data
```

`./backlog-data` の下に次のように書き出されます。

```
backlog-data/
├── issues/       ← 課題（作成年ごとのフォルダ）
├── wiki/         ← Wiki（階層どおりのフォルダ）
└── documents/    ← ドキュメント（ツリーどおりのフォルダ）
```

各フォルダには `backlog-settings.json`（どのスペース・プロジェクトから取ったかと最終更新日時）が置かれます。API キーはこのファイルに保存されません。

::: tip API キーを毎回打たない
API キーは環境変数 `BACKLOG_API_KEY` や、実行するディレクトリの `.env` ファイルに書いておけます。詳しくは [環境変数と設定ファイル](../reference/configuration) を見てください。
:::

## 最新の状態にする

2 回目以降は、エクスポートしたディレクトリで `update` を実行するだけです。前回の実行以降に変わった項目だけを取り直します。

```sh
cd ./backlog-data
backlog-exporter update
```

定期的に回す方法は [定期的に最新化する](./workflow) にまとめています。

## 次に読むもの

- [コマンド一覧](../commands/)：各コマンドとフラグ
- [出力形式](../reference/output-format)：書き出される Markdown の中身
- [添付ファイル](../reference/attachments)：添付や画像も一緒に取る
