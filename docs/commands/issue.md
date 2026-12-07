# issue

課題を Markdown ファイルとしてエクスポートします。課題は作成年ごとのフォルダに整理されます。

```sh
backlog-exporter issue --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --output ./issues
```

出力先を省略すると `./backlog-issues` に書き出します。

## フラグ

[共通のフラグ](./#common-flags) に加えて次を使えます。

| フラグ               | 説明                                                               |
| -------------------- | ------------------------------------------------------------------ |
| `--statusId`         | 指定したステータス ID の課題だけを取得（カンマ区切りで複数指定可） |
| `-m, --maxCount`     | 既定値 5000。下の注意を見てください                                |
| `--issueKeyFileName` | ファイル名を課題キーにする                                         |
| `--issueKeyFolder`   | 課題キーごとにフォルダを作る                                       |

## 取得する件数 {#max-count}

::: warning `--maxCount` について
現在の実装では、`--maxCount` は 1 回の API 呼び出しで取る件数（最大 100）にしか効かず、取得する課題の総数は制限されません。課題はいつも全件取得します。
:::

## ファイル名とフォルダ {#file-naming}

`--issueKeyFileName` と `--issueKeyFolder` は組み合わせて使えます。`issue` / `all` で指定した値は `backlog-settings.json` に保存され、以降の `update` と `prune` でも同じ形として扱います。形を変えたいときは `update` ではなく `issue` / `all` でエクスポートし直してください（[update の注意](./update#format-flags)）。

```sh
# PROJECT-123.md のように課題キーをファイル名にする
backlog-exporter issue --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --issueKeyFileName

# 課題キーのフォルダの中に書き出す（添付ファイルも同じフォルダにまとまる）
backlog-exporter issue --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --issueKeyFolder
```

## 例

```sh
# ステータス ID 1・2・3 の課題だけ
backlog-exporter issue --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --statusId 1,2,3

# 添付ファイルも一緒に
backlog-exporter issue --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --downloadAttachments
```

書き出される内容は [出力形式](../reference/output-format#issue) を見てください。カスタム属性・コメント・親課題・子課題も含まれます。
