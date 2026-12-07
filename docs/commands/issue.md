# issue

課題を Markdown ファイルとしてエクスポートします。課題は作成年ごとのフォルダに整理されます。

```sh
backlog-exporter issue --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --output ./issues
```

出力先を省略すると `./backlog-issues` に書き出します。

## フラグ

[共通のフラグ](./#共通のフラグ) に加えて次を使えます。

| フラグ               | 説明                                                               |
| -------------------- | ------------------------------------------------------------------ |
| `--statusId`         | 指定したステータス ID の課題だけを取得（カンマ区切りで複数指定可） |
| `-m, --maxCount`     | 取得する課題の最大数（既定値 5000）                                |
| `--issueKeyFileName` | ファイル名を課題キーにする                                         |
| `--issueKeyFolder`   | 課題キーごとにフォルダを作る                                       |

## ファイル名とフォルダ

`--issueKeyFileName` と `--issueKeyFolder` は組み合わせて使えます。指定した値は `backlog-settings.json` に保存され、以降の `update` でも同じ形で書き出します。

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

# 最大 10000 件まで取得
backlog-exporter issue --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --maxCount 10000

# 添付ファイルも一緒に
backlog-exporter issue --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --downloadAttachments
```

書き出される内容は [出力形式](../reference/output-format#課題) を見てください。カスタム属性・コメント・親課題・子課題も含まれます。
