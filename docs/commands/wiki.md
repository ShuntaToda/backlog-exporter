# wiki

Wiki ページを Markdown ファイルとしてエクスポートします。Wiki の階層はディレクトリとして再現します。

```sh
backlog-exporter wiki --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --output ./wiki
```

出力先を省略すると `./wiki` に書き出します。

## フラグ

[共通のフラグ](./#common-flags) だけを使います。

## メモ

- 本文は Backlog の記法のまま保存します（Markdown に変換しません）
- 添付ファイルを `-d` でダウンロードした場合も、本文中の添付の参照は書き換えません。`## 添付ファイル` のリンクから開けます

書き出される内容は [出力形式](../reference/output-format#wiki) を見てください。
