# OAuth の設定手順

API キーを発行しなくても、Backlog にアプリを 1 つ登録して許可するだけでエクスポートできます。所要時間は 5 分ほどです。仕組みの説明は [認証](./authentication#oauth) にあります。

## 0. 準備

- Node.js 22 以上
- backlog-exporter v1.4.0 以降（`npm install -g backlog-exporter`）
- エクスポートしたい Backlog スペースに入れる Nulab アカウント

::: info
アプリは各自で登録します。Client Secret は人と共有しないでください。
:::

## 1. Backlog Developer サイトでアプリを登録する

[Backlog アプリケーション登録](https://backlog.com/developer/applications/) を開き、「アプリケーション管理ページ」を押します。Nulab アカウントでのログインを求められたらログインします。

![Backlog アプリケーション登録のトップページ](/images/oauth/01-top.jpg)

「新規登録」を押します。

![アプリケーション一覧の新規登録ボタン](/images/oauth/02-list.jpg)

次のように入力して「作成」を押します。

| 項目                   | 入力する値                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------- |
| Redirect URI           | `http://localhost:5033/callback`<br>この値のままにすると、あとで何も指定せずに済みます |
| アプリケーション名     | 自由（例：`backlog-exporter (local)`）。許可画面に表示されます                         |
| アプリケーションの説明 | 自由。許可画面に表示されます                                                           |
| サイト URL             | 自由（例：`https://github.com/ShuntaToda/backlog-exporter`）                           |

![入力済みの登録フォーム](/images/oauth/03-form.jpg)

::: tip
登録したアプリは backlog.com・backlog.jp・backlogtool.com のどのスペースでも使えます。スペースごとに登録し直す必要はありません。
:::

## 2. Client ID と Client Secret を控える

作成すると詳細画面に **Client Id** と **Client Secret** が表示されます。右のボタンでコピーできます。

![作成後の詳細画面（値はぼかしています）](/images/oauth/04-created.jpg)

::: warning
Client Secret はパスワードと同じ扱いです。チャットやリポジトリに貼らず、1Password などのパスワード管理ツールに保存しておくのがおすすめです。
:::

## 3. login を実行する

Client Secret をどこに置くかで、2 通りから選べます。`example.backlog.jp` は自分のスペースのドメインに置き換えてください。

::: code-group

```sh [A. 手元に保存する（手軽）]
export BACKLOG_OAUTH_CLIENT_ID='控えたClient Id'
read -s BACKLOG_OAUTH_CLIENT_SECRET
# ↑ Secret を貼って Enter（画面にも履歴にも残りません）
export BACKLOG_OAUTH_CLIENT_SECRET

backlog-exporter login --domain example.backlog.jp
```

```sh [B. 1Password から渡す（保存しない）]
# op.env（Secret の値は書かず、1Password の参照だけを書く）
#   BACKLOG_OAUTH_CLIENT_ID=控えたClient Id
#   BACKLOG_OAUTH_CLIENT_SECRET=op://Vault/Item/field

op run --env-file=op.env -- \
  backlog-exporter login --domain example.backlog.jp \
  --no-saveClientSecret
```

:::

- **A** は Client Secret もログイン情報と一緒に保存します。以降は何も渡さずに使えます
- **B** は Client Secret を手元のファイルに残しません。トークンの更新（1 時間ごと）に Secret が要るため、以降も実行のたびに `op run` 経由で渡します

::: details B で参照のファイルを .env ではなく op.env にする理由
backlog-exporter は実行したディレクトリの `.env` を自動で読み込みます。`.env` に `op://...` の参照を書くと、`op run` を付け忘れたときに参照の文字列そのものが Client ID・Secret として使われてしまうため、別の名前のファイルにしておくのが安全です。
:::

実行するとブラウザが開きます。開かない場合は、ターミナルに表示された URL を自分で開いてください。

## 4. ブラウザで「許可する」を押す

アプリ名・スペース・自分のアカウントが合っていることを確かめて「許可する」を押します。

![Backlog の許可画面（スペース名とメールアドレスはぼかしています）](/images/oauth/05-consent.jpg)

ブラウザに「ブラウザでの操作は完了しました」と表示され、ターミナルに `example.backlog.jp へのログインが完了しました` と出れば完了です。ブラウザで操作しないまま 5 分たつと、`login` は止まります。

ログイン情報は次の場所に保存されます。macOS / Linux では自分だけが読める権限（ファイルは `600`、フォルダは `700`）にします。

| OS            | 保存先                                                  |
| ------------- | ------------------------------------------------------- |
| macOS / Linux | `~/.config/backlog-exporter/oauth/<ドメイン>.json`      |
| Windows       | `%LOCALAPPDATA%\backlog-exporter\oauth\<ドメイン>.json` |

## 5. エクスポートする

API キーを指定せずに、いつもどおり実行します。「OAuthのログイン情報を使用します」と表示されれば OAuth で動いています。

::: code-group

```sh [A を選んだ場合]
backlog-exporter all --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --output ./backlog
```

```sh [B を選んだ場合]
# トークンの更新に Secret が要るため op run 経由で
op run --env-file=op.env -- \
  backlog-exporter all --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --output ./backlog
```

:::

- アクセストークンは 1 時間で切れますが、自動で更新されます
- API キー（`--apiKey` や `BACKLOG_API_KEY`）が指定されていれば、そちらが優先されます
- ログイン情報を消すときは `backlog-exporter logout --domain example.backlog.jp`

うまくいかないときは [うまくいかないとき](../reference/troubleshooting#oauth) を見てください。
