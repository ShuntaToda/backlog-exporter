# update

エクスポート済みのデータを最新の状態に更新します。指定したディレクトリ（省略時はカレントディレクトリ）の下にある `backlog-settings.json` を探し、見つかったフォルダごとに、前回の実行（`lastUpdated`）以降に更新された項目だけを取り直します。

```sh
backlog-exporter update
backlog-exporter update ./backlog-data
```

ドメイン・プロジェクト・出力の形（`--issueKeyFileName` など）は `backlog-settings.json` から読むので、指定し直す必要はありません。認証情報は保存されないため、API キーは環境変数か `.env` で渡すか、OAuth でログインしておきます。

## フラグ

| フラグ                                       | 説明                                                                     |
| -------------------------------------------- | ------------------------------------------------------------------------ |
| `-f, --force`                                | 確認を出さずに実行する。cron・CI では必須です                            |
| `--issuesOnly`                               | 課題だけを更新（種類を記録していないフォルダのみ。[注意](#notes)を参照） |
| `--wikisOnly`                                | Wiki だけを更新（同上）                                                  |
| `--documentsOnly`                            | ドキュメントだけを更新（同上）                                           |
| `--issueIdOrKey`                             | 指定した課題（キーまたは ID）だけを取り直す                              |
| `--wikiId`                                   | 指定した Wiki（ID）だけを取り直す                                        |
| `--documentId`                               | 指定したドキュメント（ID）だけを取り直す                                 |
| `-d, --downloadAttachments`                  | 添付ファイルもダウンロード（省略時は設定ファイルの値）                   |
| `--issueKeyFileName` / `--issueKeyFolder`    | この実行だけ課題の書き出し方を変える（[注意](#format-flags)を参照）      |
| `--apiKey` / `--domain` / `--projectIdOrKey` | 設定ファイルの値の代わりに使う値                                         |

## 注意 {#notes}

### 確認と cron・CI

`--force` を付けないと、実行前に確認を出します。端末ではない環境（cron・CI など）では確認に答えられないため、何も更新せずに終了します。人がいない環境では必ず `--force` を付けてください。

### 種類だけを更新するフラグ

`all` / `issue` / `wiki` / `document` で作ったフォルダは、`backlog-settings.json` に種類（`folderType`）を記録しています。種類を記録したフォルダでは、`--issuesOnly` などを付けても記録した種類だけを更新します。これらのフラグが効くのは、種類を記録していない古いフォルダだけです。

### 書き出し方のフラグ {#format-flags}

`update` に付けた `--issueKeyFileName` / `--issueKeyFolder` はその実行だけに効き、`backlog-settings.json` には保存しません。`prune` は保存された書き出し方でファイル名を比べるため、`update` だけで書き出し方を変えると、そのあとの `prune` が新しい名前のファイルを「Backlog に無いもの」として消すことがあります。書き出し方を変えるときは `issue` / `all` でエクスポートし直してください。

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
