# studio-rizi

studio-rizi（スタジオリジ、IT・ウェブ開発の個人事業）の会社用サイトです。正式サイトは準備中で、現在はデモページを公開しています。

- 公開URL: https://studio-rizi.pages.dev/
- 公開対象: `website/`
- ホスティング: Cloudflare Pages（`main` への push で自動デプロイ）

## 個人サイト移行（2026-12-26）

以前このドメインで公開していた個人ポートフォリオとプロジェクト紹介サイトは、[yukiorita.pages.dev](https://yukiorita.pages.dev/)（リポジトリ: `oriyu90/yukiorita`）へ移行しました。

- 旧パス（`/projects/*`、`/en/*`、`/zh/*`、`/pt/*`、`/news.html`、`/profile.html`、`/assets/*`）は `website/_redirects` で yukiorita 側の同じパスへ301リダイレクトします。
- 例外: Tango pro の移行案内（`/tango-pro-migration/`）と Web版（`/projects/tango-pro/web/`）は、旧オリジンに保存された学習データの書き出し用にこのドメインへ残しています。`website/_headers` の COOP/COEP はそのために必須です。
- このリポジトリ内の旧サイト用スクリプト・ドキュメント（`scripts/`、`projects/`、`ARCHITECTURE.md` 等）は移行前の履歴です。現行の個人サイトの一次情報は `oriyu90/yukiorita` と common-rules-document を参照してください。
