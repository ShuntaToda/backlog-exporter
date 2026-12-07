# prune

Backlog で削除・移動された課題・ドキュメント・Wiki のローカルファイルと、空になったディレクトリを削除して、Backlog と同じ状態に揃えます。

```sh
backlog-exporter prune
backlog-exporter prune ./backlog-documents
backlog-exporter prune --force
```

## フラグ

| フラグ                                       | 説明                             |
| -------------------------------------------- | -------------------------------- |
| `-f, --force`                                | 確認を出さずに削除する           |
| `--apiKey` / `--domain` / `--projectIdOrKey` | 設定ファイルの値の代わりに使う値 |

## 消えるもの・消えないもの

::: danger ファイルを削除するコマンドです
実行前に確認を求めます。端末ではない環境（CI・パイプ）では確認できないため、`--force` を付けない限り何も消さずに止まります。
:::

- 対象は課題・ドキュメント・Wiki のフォルダです（`backlog-settings.json` の `folderType` で判定します）
- 削除するのは `.md` ファイルだけです。`backlog-settings.json`・`backlog-update.log`・`.md` 以外のファイルには触れません
- 対象フォルダの中に**自分で置いた** `.md` ファイルや空のディレクトリも、Backlog に無いものとして削除されます
- 添付ファイルは、Backlog で削除されていても誤削除を防ぐため残します
- ファイル名は保存したときと同じ規則で比べるので、記号の置き換えの違いで誤って消すことはありません。ドキュメントの情報を取れなかったときは、何も消さずに止まります
- 削除したファイルは `backlog-update.log` に記録します
