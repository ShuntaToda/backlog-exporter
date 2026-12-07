# login / logout

## login

Backlog に OAuth 2.0 でログインし、API キー無しでエクスポートできるようにします。事前に Backlog Developer サイトでアプリを登録しておきます。画面付きの手順は [OAuth の設定手順](../guide/oauth-setup) にあります。

```sh
export BACKLOG_OAUTH_CLIENT_ID=あなたのClientID
export BACKLOG_OAUTH_CLIENT_SECRET=あなたのClientSecret
backlog-exporter login --domain example.backlog.jp
```

| フラグ                    | 環境変数                      | 説明                                                                                                                                                               |
| ------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--domain`                |                               | **必須**。ログインするスペースのドメイン                                                                                                                           |
| `--clientId`              | `BACKLOG_OAUTH_CLIENT_ID`     | **必須**。登録したアプリの Client ID                                                                                                                               |
| `--clientSecret`          | `BACKLOG_OAUTH_CLIENT_SECRET` | **必須**。登録したアプリの Client Secret。シェルの履歴に残らないよう、環境変数で渡すのがおすすめです                                                               |
| `--redirectUri`           | `BACKLOG_OAUTH_REDIRECT_URI`  | アプリに登録した Redirect URI。既定値は `http://localhost:5033/callback`                                                                                           |
| `--[no-]saveClientSecret` |                               | 既定では Client Secret もログイン情報と一緒に保存します。`--no-saveClientSecret` で保存せず、トークンの更新時に環境変数 `BACKLOG_OAUTH_CLIENT_SECRET` から読みます |

### Redirect URI を既定値以外にする

`http://localhost:<ポート>/...` か `http://127.0.0.1:<ポート>/...` の形なら、ポートとパスは自由です。アプリに登録した値と同じものを渡してください。

```sh
backlog-exporter login --domain example.backlog.jp --redirectUri http://localhost:8080/callback
```

### Client Secret を 1Password などに置く

`--no-saveClientSecret` を付けると、Client Secret をログイン情報のファイルに保存しません。トークンの更新（1 時間ごと）に Secret が要るため、その後の実行でも環境変数 `BACKLOG_OAUTH_CLIENT_SECRET` で渡します。

```sh
op run --env-file=op.env -- backlog-exporter login --domain example.backlog.jp --no-saveClientSecret
op run --env-file=op.env -- backlog-exporter update
```

- トークン（アクセストークンとリフレッシュトークン）は更新のたびに置き換わるため、1Password ではなくログイン情報のファイルに保存します
- Secret を保存しておらず環境変数でも渡されていないときは、トークンの更新の前に止まり、渡し方を案内します
- 保存していても、環境変数で渡された Secret があればそちらを優先します

## logout

`login` で保存したログイン情報（トークンと Client Secret）を削除します。

```sh
backlog-exporter logout --domain example.backlog.jp
```

| フラグ     | 説明                                           |
| ---------- | ---------------------------------------------- |
| `--domain` | **必須**。ログイン情報を消すスペースのドメイン |
