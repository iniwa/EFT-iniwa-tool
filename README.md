# Iniwa's Intel Center (EFT Tool)

Escape from Tarkov 用のブラウザベース進捗管理ツール。
タスク・ハイドアウト・鍵・弾薬・トレーダー納品アイテムなどを一括で管理できます。

🌐 **公開URL**: <https://efttool.iniwach.com/>

> ⚠️ 本ツールは **AI（Gemini / Claude 等）にコードを書かせて作成しています**。
> 著者本人はコードをほぼ読んでおらず、深い知識もありません。
> いかなる問題が起きても**全てにおいて自己責任**でお願いします。

> 🛰 データ取得元として [tarkov.dev](https://tarkov.dev/) の JSON API を利用しています（レガシーの GraphQL API はメンテナンスモードのため、JSON API 失敗時の最終フォールバックとしてのみ利用）。
> tarkov.dev サーバへの負荷を抑えるため、本ツール側で **5 分間隔のクールダウン** を自主的に設けています。
> 更新ボタンの連打はおやめください（API 側で課された制限ではなく、運営者の自主規制です）。

---

## 主な機能

- **タスク管理** — Kappa / Lightkeeper 別の進捗チェック、前提依存の解決
- **ハイドアウト管理** — モジュールごとのレベル進捗
- **必要 FIR (Found In Raid) アイテム集計** — 納品要件を自動算出してショッピングリスト化
- **鍵管理** — マップ別の所持／優先度（SS〜F のレーティング）
- **弾薬チャート** — ペネ値・ダメージで横断比較
- **アイテム検索 / 図鑑** — タスク用途や入手元から逆引き
- **フローチャート / ストーリー** — 主要タスクラインの可視化
- **メモ機能** — 武器・アーマー・グレネード・ヘルス・スティム・トレーダー・アイテムの個人メモ
- **配信オーバーレイ** — `?overlay=tasks` で OBS のブラウザソース向け透過オーバーレイ
- **データ Import / Export** — JSON でバックアップ・復元
- **PvE / PvP / Seasonal PvP 別管理** — モードごとに別セーブ。Seasonal PvPは独立し、新シーズン開始時に進捗をリセット
- **Personal Modifierビルダー** — 🧬 Modifierタブで KORD BREACH Season 1 と UNTAR Control Season 2 を切り替え、ポイント試算・プリセット・共有リンクを利用できます。シーズン指定のないModifier画面は UNTAR Control（Season 2）を初期表示します。選んだ構成は2列のPNG画像として保存できます。シーズン1では実績の目安も表示します。
- **タスクステータス / トレーダー条件** — 進行中・失敗を記録し、必要LLやクリア数の条件を確認
- **静的ページ** — About / 使い方 / FAQ / プライバシーポリシー / 利用規約

---

## 技術スタック

| 項目 | 技術 |
|---|---|
| フレームワーク | Vue 3.5 (Composition API, `<script setup>` SFC) |
| ルーター | Vue Router 4 (`createWebHistory`) |
| ビルド | Vite 8 |
| UI | Bootstrap 5 + カスタム CSS（ダークテーマ） |
| 図 | Mermaid 11 |
| アプリ版 | 3.6.0 |
| 照合したゲーム版 | [EFT 1.4.0.0](https://steamcommunity.com/app/3932890/announcements/detail/759583093144161402) |
| 状態管理 | composable シングルトン (`ref` / `computed`) |
| データソース | [tarkov.dev JSON API](https://json.tarkov.dev/)（レガシー GraphQL API はフォールバック） |
| 永続化 | localStorage（ユーザーデータ） / IndexedDB（API キャッシュ） |
| アクセス解析 | [Umami](https://umami.is/) (self-hosted, Cookie 不使用) |
| ホスティング | [Cloudflare Pages](https://pages.cloudflare.com/) |

データはすべて利用者のブラウザ内（`localStorage` / IndexedDB）に保存されます。サーバ側にユーザーデータは保存しません。
Personal Modifierのプリセットは進捗とは別の `eft_season_modifier_builds_v1` に保存されます。シーズン1の一覧はコミュニティ観測値、シーズン2が初期表示です。シーズン2の全体6種は1.4.0.0準拠です。個人効果とポイントは事前発表を基にした試算のため、キャラクター作成時にゲーム内で確認してください。

---

## ローカルで動かす

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ にビルド成果物
npm run preview  # ビルド結果のプレビュー
npm test         # Node 組み込みテストランナー
```

`createWebHistory()` を使っているため、本番環境では SPA fallback の設定が必須です。
本リポジトリでは Cloudflare Pages 用に `public/_redirects` を同梱しています
（`/*  /index.html  200`）。
セキュリティヘッダーは `public/_headers` で定義し、ビルド時に `dist/` へコピーされます。

> 旧バージョン (v3.0.0 未満) は CDN 版 Vue を使った静的 HTML / JS でしたが、
> 現在は Vite + SFC 構成のため `index.html` をダブルクリックでは動きません。

---

## サンプルデータ

`example/sample.json` に開発者の進捗状況のスナップショットを置いてあります。
ヘッダーの「データ操作」（スマホでは「⋯」）の `Import` から読み込むと、自分でゼロから入力する手間を省けます。

---

## 開発ワークフロー

本プロジェクトは AI エージェント主体で開発しています。

- リポジトリ作業の実行方針・保護対象・検証条件は `AGENTS.md` を正本とします。
- 通常の作業は現在の Codex タスク内で完結させ、要件と検証条件が確定した
  複数ステップの実装だけを必要に応じて native Codex subagent に委譲します。
- `docs/handoffs/` は、中断からの再開、セッションをまたぐ作業、運用上の承認境界など、
  状態を永続化する必要がある場合だけ使用します。完了済みの記録は
  `docs/handoffs/archive/` に保管します。
- 改善候補は `docs/improvements.md` のチェックリストで管理します
  （機能追加のアイデアは対象外）。
- `npm test` で Node 組み込みテストを実行できます。リンター・フォーマッター・型チェック・CI は未導入のため、該当する自動検証はありません。

---

## ライセンス

[MIT License](./LICENSE) — フォーク・改変・再配布いずれも自由です。
ただし、フォーク版を運用される場合も tarkov.dev API への過剰なリクエストが
飛ばないよう（クールダウン等の自主規制を）配慮してください。

---

## クレジット / 連絡先

- データ提供: [tarkov.dev](https://tarkov.dev/)
- ゲーム本体・各種商標: [Battlestate Games](https://www.battlestategames.com/) — 本ツールは公式とは無関係の非公式ファンメイドツールです
- 著者: [@iniwach](https://twitter.com/iniwach)
- 不具合・要望: メニューの「📮 意見箱（Google フォーム）」または X (Twitter) DM
