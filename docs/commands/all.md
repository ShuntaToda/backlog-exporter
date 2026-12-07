# all

課題・Wiki・ドキュメントを一度にエクスポートします。

```sh
backlog-exporter all --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --output ./backlog-data
```

出力先（既定値 `./backlog-data`）の下に、種類ごとのフォルダを作ります。

```
backlog-data/
├── issues/
├── wiki/
└── documents/
```

## フラグ

[共通のフラグ](./#common-flags) に加えて次を使えます。

| フラグ               | 説明                                                                               |
| -------------------- | ---------------------------------------------------------------------------------- |
| `--only`             | 指定した種類だけをエクスポート（例：`--only issues,wiki`）                         |
| `--exclude`          | 指定した種類を除外（例：`--exclude documents`）                                    |
| `-m, --maxCount`     | 既定値 5000。課題の総数は制限されません（[issue の注意](./issue#max-count)を参照） |
| `--issueKeyFileName` | 課題のファイル名を課題キーにする（[issue](./issue#file-naming)）                   |
| `--issueKeyFolder`   | 課題キーごとにフォルダを作る                                                       |

種類は `issues` / `wiki` / `documents` をカンマ区切りで指定します。`--only` と `--exclude` は同時に使えません。

## Wiki とドキュメントの選択

`--only` / `--exclude` を付けずに端末から実行すると、Wiki とドキュメントのどちらを取得するかを聞かれます（Backlog は Wiki からドキュメントへの移行を予定しています）。

```
BacklogのWikiとドキュメントのどちらを取得しますか？（BacklogはWikiからドキュメントへの移行を予定しています）
  [1] 両方（デフォルト）  [2] Wikiのみ  [3] ドキュメントのみ
```

CI やパイプ経由など、端末ではない環境では聞かずに両方を取得します。

## 例

```sh
# 課題と Wiki だけ
backlog-exporter all --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --only issues,wiki

# ドキュメント以外
backlog-exporter all --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --exclude documents

# 添付ファイルも一緒に
backlog-exporter all --domain example.backlog.jp --projectIdOrKey PROJECT_KEY -d
```
