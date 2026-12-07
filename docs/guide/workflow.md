# 定期的に最新化する

一度エクスポートしたフォルダは、`update` で差分だけを取り直して最新に保てます。

## 基本の流れ

```sh
# 初回：全部を取得する
backlog-exporter all --domain example.backlog.jp --projectIdOrKey PROJECT_KEY --output ./backlog-data

# 2 回目以降：変わったものだけを取り直す
backlog-exporter update ./backlog-data

# Backlog で削除・移動されたものをローカルからも消す
backlog-exporter prune ./backlog-data
```

- `update` は指定したディレクトリの下にある `backlog-settings.json` を探し、見つかったフォルダごとに前回の実行（`lastUpdated`）以降に更新された項目を取り直します
- `update` は追加・上書きだけを行います。Backlog で削除・移動されたファイルはローカルに残るため、揃えたいときは `prune` を実行します
- `update` と `prune` は実行前に確認を求めます。cron や CI のように人がいない環境では、`--force` を付けないと何もせずに終わります

## cron で毎朝更新する例

```sh
# crontab -e
0 7 * * * cd /path/to/backlog-data && BACKLOG_API_KEY=YOUR_API_KEY /usr/local/bin/backlog-exporter update --force >> update.log 2>&1
```

OAuth でログインしている場合は `BACKLOG_API_KEY` は要りません。トークンは実行時に自動で更新されます。

## Git で履歴を残す

エクスポート先を Git リポジトリにしておくと、Backlog の変更履歴を差分として残せます。`backlog-settings.json` には API キーもトークンも保存されないので、コミットしてかまいません。

```sh
cd ./backlog-data
git init
backlog-exporter update --force
git add -A && git commit -m "Backlog の最新化"
```

## 特定の項目だけを取り直す

全体ではなく、決まった課題・Wiki・ドキュメントだけを取り直したいときは ID を指定します。この実行では `lastUpdated` を進めないので、次の通常の `update` に影響しません。

```sh
backlog-exporter update --issueIdOrKey PROJECT-1,PROJECT-2
```

詳しくは [update](../commands/update) を見てください。
