# habit-journal

習慣・振り返り＋一行ジャーナルのアプリ。個人開発の学習プロジェクトで、今はローカルの開発環境だけがある。

## システム構成

Docker Compose で frontend / backend / db の 3 つのコンテナを動かす。

```mermaid
flowchart LR
    browser["ブラウザ"]

    subgraph compose["Docker Compose"]
        frontend["frontend<br>Vite 開発サーバー<br>React + TypeScript"]
        backend["backend<br>Rails（API モード）"]
        db[("db<br>PostgreSQL")]
    end

    browser -- "localhost:5173" --> frontend
    frontend -- "/api を中継<br>backend:3000" --> backend
    backend -- "db:5432" --> db
```

| サービス | 役割 | 技術 | ポート |
|---|---|---|---|
| frontend | 画面。`/api` への通信を backend に中継する | Vite 8 / React 19 / TypeScript | 5173 |
| backend | API | Rails 8.1（API モード）/ Ruby 3.4 | 3000 |
| db | データの保存 | PostgreSQL 17 | 5432 |

### 通信の流れ

1. ブラウザは `http://localhost:5173` の frontend だけを開く
2. 画面が `/api/...` を呼ぶと、Vite の開発サーバーが backend（`http://backend:3000`）に中継する
3. backend が db（`db:5432`）に問い合わせて、JSON を返す

ブラウザから見ると画面も API も同じ 5173 番なので、CORS の設定が要らない。中継先は `compose.yaml` の `API_PROXY_TARGET` で渡している。

コンテナ同士は、Docker Compose が作るネットワークの中でサービス名（`backend`・`db`）で届く。

### ディレクトリ

```
.
├── compose.yaml   # 3 つのサービスの定義
├── backend/       # Rails（API モード）
└── frontend/      # Vite + React + TypeScript
```

backend と frontend のコードはコンテナにマウントしているので、編集はビルドし直さずに反映される。db のデータは名前付きボリューム（`db-data`）に残る。

## 起動

```bash
docker compose up
```

- 画面: http://localhost:5173
- ヘルスチェック: http://localhost:3000/api/health

`/api/health` は backend から db に `SELECT 1` を投げ、つながっていれば `{"status":"ok","database":"connected"}` を返す。画面のトップページはこの結果を表示するので、「API: ok／データベース: connected」と出ていれば 3 つがつながっている。

停止は `docker compose down`。

## 開発の進め方

`main` への直接の push は禁止している。`main` からブランチを切り、プルリクエストを作ってレビューしてからマージする。
