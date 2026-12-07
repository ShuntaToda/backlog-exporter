# 環境変数と設定ファイル

## 環境変数

| 環境変数                      | 使うコマンド                    | 説明                                                                                                                                       |
| ----------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `BACKLOG_API_KEY`             | エクスポート・`update`・`prune` | API キー。`--apiKey` を付けないときに使います                                                                                              |
| `BACKLOG_OAUTH_CLIENT_ID`     | `login`                         | 登録したアプリの Client ID                                                                                                                 |
| `BACKLOG_OAUTH_CLIENT_SECRET` | `login`・トークンの更新         | 登録したアプリの Client Secret。トークンの更新では、設定されていれば保存した Secret より優先します（`--no-saveClientSecret` のときは必須） |
| `BACKLOG_OAUTH_REDIRECT_URI`  | `login`                         | アプリに登録した Redirect URI（既定値 `http://localhost:5033/callback`）                                                                   |
| `BACKLOG_EXPORTER_CONFIG_DIR` | すべて                          | ログイン情報の保存先のフォルダを変える                                                                                                     |
| `XDG_CONFIG_HOME`             | すべて                          | 設定されていれば `$XDG_CONFIG_HOME/backlog-exporter` に保存する                                                                            |

### .env ファイル

実行したディレクトリに `.env` があれば、自動で読み込みます。

```sh
# .env
BACKLOG_API_KEY=YOUR_API_KEY
```

::: warning
`.env` は Git にコミットしないでください（`.gitignore` に入れておきます）。
:::

## backlog-settings.json

エクスポートした各フォルダに置かれる設定ファイルです。`update` と `prune` はこのファイルを探して、どこから何を取るかを決めます。

| 項目                                  | 内容                                                                  |
| ------------------------------------- | --------------------------------------------------------------------- |
| `domain`                              | Backlog のドメイン                                                    |
| `projectIdOrKey`                      | プロジェクトキーまたは ID                                             |
| `folderType`                          | フォルダの種類（課題・Wiki・ドキュメント）                            |
| `outputDir`                           | 出力先                                                                |
| `lastUpdated`                         | 最後に全体を更新した日時。`update` はこれ以降に変わったものを取ります |
| `downloadAttachments`                 | 添付ファイルをダウンロードするか                                      |
| `issueKeyFileName` / `issueKeyFolder` | 課題の書き出し方                                                      |

API キーと OAuth のトークンはこのファイルに保存しません（古いバージョンで作ったファイルに `apiKey` が残っている場合、`update` / `prune` はそれを環境変数より優先して使います）。エクスポート先を Git で管理してもかまいません。

同じフォルダには、取得・削除の記録 `backlog-update.log` も書き出します。

## OAuth のログイン情報の保存先 {#oauth-credentials}

`login` で保存したログイン情報は、スペース（ドメイン）ごとに 1 つのファイルになります。macOS / Linux では、ファイルを本人だけが読み書きできる権限（`600`）、フォルダを `700` にします。Windows ではこの権限の指定は効かないため、ユーザーごとの `%LOCALAPPDATA%` の下に置いています。

| 条件                                 | 保存先                                                    |
| ------------------------------------ | --------------------------------------------------------- |
| `BACKLOG_EXPORTER_CONFIG_DIR` がある | `$BACKLOG_EXPORTER_CONFIG_DIR/oauth/<ドメイン>.json`      |
| `XDG_CONFIG_HOME` がある             | `$XDG_CONFIG_HOME/backlog-exporter/oauth/<ドメイン>.json` |
| Windows                              | `%LOCALAPPDATA%\backlog-exporter\oauth\<ドメイン>.json`   |
| それ以外（macOS / Linux）            | `~/.config/backlog-exporter/oauth/<ドメイン>.json`        |

上から順に、先に当てはまったものを使います。Windows で `%APPDATA%` ではなく `%LOCALAPPDATA%` を使うのは、移動プロファイルで他の PC に同期されないようにするためです。
