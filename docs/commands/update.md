# update

エクスポート済みのデータを最新の状態に更新します。指定したディレクトリ（省略時はカレントディレクトリ）の下にある `backlog-settings.json` を探し、見つかったフォルダごとに、前回の実行（`lastUpdated`）以降に更新された項目だけを取り直します。

```sh
backlog-exporter update
backlog-exporter update ./backlog-data
```

ドメイン・プロジェクト・出力の形（`--issueKeyFileName` など）は `backlog-settings.json` から読むので、指定し直す必要はありません。認証情報は保存されないため、API キーは環境変数か `.env` で渡すか、OAuth でログインしておきます。

## フラグ

| フラグ                                       | 説明                                                            |
| -------------------------------------------- | --------------------------------------------------------------- |
| `-f, --force`                                | 確認を出さずに実行する（cron・CI 向け）                         |
| `--issuesOnly`                               | 課題だけを更新                                                  |
| `--wikisOnly`                                | Wiki だけを更新                                                 |
| `--documentsOnly`                            | ドキュメントだけを更新                                          |
| `--issueIdOrKey`                             | 指定した課題（キーまたは ID）だけを取り直す                     |
| `--wikiId`                                   | 指定した Wiki（ID）だけを取り直す                               |
| `--documentId`                               | 指定したドキュメント（ID）だけを取り直す                        |
| `-d, --downloadAttachments`                  | 添付ファイルもダウンロード（省略時は設定ファイルの値）          |
| `--issueKeyFileName` / `--issueKeyFolder`    | 課題の書き出し方を指定（[issue](./issue#ファイル名とフォルダ)） |
| `--apiKey` / `--domain` / `--projectIdOrKey` | 設定ファイルの値の代わりに使う値                                |

## 特定の項目だけを取り直す

ID 指定のフラグは、いずれもカンマ区切りで複数指定できます。

```sh
backlog-exporter update --issueIdOrKey PROJECT-1,PROJECT-2
backlog-exporter update --wikiId 12345,12346
backlog-exporter update --documentId abc123,def456
```

- 指定したフラグに対応する種類だけを取り直し、ほかの種類は更新しません（例：`--wikiId` だけなら課題・ドキュメントは更新しません）
- 指定した項目以外のローカルファイルには触れません
- 全件の差分更新ではないため、`lastUpdated` は進めません。次回の通常の `update` に影響しません

## 親課題・子課題の書き直し

ID を指定しない差分更新では、更新された課題に加えて、その直接の親課題・子課題も書き直します。子課題の追加や件名の変更は親子どちらのファイルにも反映されます。

ただし、親課題を変更・解除した子課題の**元の親**と、削除された子課題の親は書き直されません。揃えるには `issue` / `all` で再エクスポートしてください。

## 削除されたものは残る

`update` は追加・上書きだけを行います。Backlog で削除・移動された課題・Wiki・ドキュメントのファイルはローカルに残るので、揃えたいときは [prune](./prune) を実行してください。
