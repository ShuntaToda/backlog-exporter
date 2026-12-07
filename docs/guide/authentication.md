# 認証（API キーと OAuth）

backlog-exporter は 2 通りの方法で Backlog にアクセスできます。どちらか一方を用意してください。

| 方法          | 向いている場面                     | 準備                                                                        |
| ------------- | ---------------------------------- | --------------------------------------------------------------------------- |
| **API キー**  | 自分で API キーを発行できる        | Backlog の「個人設定 → API」で発行                                          |
| **OAuth 2.0** | API キーを発行できない・したくない | Backlog Developer サイトにアプリを登録して `login`（[手順](./oauth-setup)） |

## どちらが使われるか

コマンドを実行するたびに、次の順で認証情報を探します。

1. `--apiKey` フラグ
2. `backlog-settings.json` の `apiKey`（`update` / `prune` のみ。古いバージョンで作ったフォルダに残っている場合）
3. 環境変数 `BACKLOG_API_KEY`（`.env` ファイルに書いたものを含む）
4. `login` で保存した、そのドメインの OAuth のログイン情報

API キーが見つかれば、ログイン済みでも API キーが優先されます。OAuth で動いているときは「OAuthのログイン情報を使用します」と表示されます。どれも無い場合は「認証情報が見つかりません」と表示して止まります。

## API キーを使う

Backlog にログインし、右上の自分のアイコンから「個人設定 → API」を開いて新しい API キーを発行します。

渡し方は 3 通りあります。

```sh
# 1. フラグで渡す
backlog-exporter all --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --apiKey YOUR_API_KEY

# 2. 環境変数で渡す
export BACKLOG_API_KEY=YOUR_API_KEY
backlog-exporter all --domain example.backlog.jp --projectIdOrKey PROJECT_KEY
```

```sh
# 3. 実行するディレクトリの .env に書く
BACKLOG_API_KEY=YOUR_API_KEY
```

::: warning
API キーはあなたのアカウントそのものの権限を持ちます。リポジトリにコミットしたり、人と共有したりしないでください。
:::

## OAuth 2.0 を使う {#oauth}

API キーの代わりに、OAuth 2.0 でログインして使えます。アプリはあなた自身が Backlog Developer サイトに登録します（backlog-exporter に共通のアプリはありません）。

![OAuth ログインの全体像](../images/oauth-overview.svg)

流れは次のとおりです。画面付きの手順は [OAuth の設定手順](./oauth-setup) にあります。

1. Backlog Developer サイトにアプリを登録し、Client ID と Client Secret を受け取る（初回のみ）
2. `backlog-exporter login --domain example.backlog.jp` を実行し、ブラウザで「許可する」を押す
3. いつもどおり `--apiKey` を付けずにエクスポートする

知っておくとよいこと：

- アクセストークンは 1 時間で切れますが、実行時に自動で更新します
- ログイン情報はスペース（ドメイン）ごとに、本人だけが読める権限で保存します。保存先は [環境変数と設定ファイル](../reference/configuration#oauth-credentials) を見てください
- Backlog の OAuth には権限を絞る仕組み（スコープ）がないため、トークンではログインしたユーザー本人と同じ操作ができます。backlog-exporter が行うのは読み取りだけです
- 消すときは `backlog-exporter logout --domain example.backlog.jp` を実行します
