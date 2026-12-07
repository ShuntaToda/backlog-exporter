# うまくいかないとき

## 認証

### 「認証情報が見つかりません」と出る

API キーも、そのドメインの OAuth のログイン情報も見つかっていません。次のどれかを用意してください。

- `--apiKey` を付ける、または `BACKLOG_API_KEY` を設定する
- `backlog-exporter login --domain <ドメイン>` で OAuth のログインをする（[手順](../guide/oauth-setup)）

`update` と `prune` では、そのフォルダを飛ばして次のフォルダに進みます。

### API キーを設定しているのに OAuth を使ってほしい

API キーがあると、ログイン済みでも API キーが優先されます。`--apiKey` を付けず、`BACKLOG_API_KEY` を外す（`.env` からも消す）と、OAuth のログイン情報を使います。古いバージョンで作った `backlog-settings.json` に `apiKey` が残っている場合は、その行も消してください。

## OAuth

### Backlog がリダイレクト URI のエラーを出す

アプリに登録した Redirect URI と、`login` が送る URI が完全に一致していません。既定値（`http://localhost:5033/callback`）以外で登録した場合は、`--redirectUri` か `BACKLOG_OAUTH_REDIRECT_URI` で同じ値を渡してください。

### Redirect URI を localhost 以外にしたい

できません。許可したあとのコードを手元の PC で受け取る仕組みのため、`http://localhost:<ポート>/...` か `http://127.0.0.1:<ポート>/...` に限ります。ポートとパスは自由です。

### 「ポート 5033 は他のプロセスが使用中です」

別のポート（例：`http://localhost:8080/callback`）でアプリを登録し直すか、アプリの詳細画面で Redirect URI を変更し、`--redirectUri` で同じ値を渡してください。

### 「トークンの更新に Client Secret が必要です」

`--no-saveClientSecret` でログインしたのに、Secret を渡さずに実行しています。`op run --env-file=op.env --` を付けるなどして、`BACKLOG_OAUTH_CLIENT_SECRET` を渡してください。

### 「OAuthのトークンを更新できませんでした」と出る

リフレッシュトークンが使えなくなっています。`backlog-exporter login` をやり直してください。

### ブラウザが開かない

ターミナルに表示された URL を自分でブラウザに貼って開いてください。5 分以内に許可しないと `login` は止まります。

## 実行

### cron・CI で update や prune が何もしない

`update` と `prune` は実行前に確認を求めます。端末ではない環境では答えられないため、`update` は確認を表示したまま何も更新せずに終わり、`prune` はエラーで止まります。人がいない環境では `--force` を付けてください。

### 削除した課題のファイルが残っている

`update` は追加・上書きだけを行います。[prune](../commands/prune) で Backlog と揃えてください。

### API の回数制限にかかった

Backlog の API の回数制限に達したときは、自動で待ってから再試行します。そのまま待ってください。

## 解決しないとき

[GitHub の Issues](https://github.com/ShuntaToda/backlog-exporter/issues) で報告してください。実行したコマンドと表示されたメッセージ（API キーやトークンは伏せて）を添えてもらえると助かります。
