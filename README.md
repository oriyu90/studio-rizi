# studio-rizi

studio-rizi（スタジオリジ、IT・ウェブ開発の個人事業）の屋号ホームページです。プロダクトの紹介と独自記事の配信を担います。基本はすべて yukiorita 側に流し、studio-rizi 側へ「ランクアップ」させるのはオーナーが認めたものだけです（Tango pro が第1号）。

- 公開URL: https://studio-rizi.pages.dev/
- 公開対象: `website/`
- ホスティング: Cloudflare Pages（`main` への push で自動デプロイ）

## 個人サイト移行（2026-12-26）

以前このドメインで公開していた個人ポートフォリオとプロジェクト紹介サイトは、[yukiorita.pages.dev](https://yukiorita.pages.dev/)（リポジトリ: `oriyu90/yukiorita`）へ移行しました。

- 旧パス（`/projects/*`、`/en/*`、`/zh/*`、`/pt/*`、`/news.html`、`/profile.html`、`/assets/*`）は `website/_redirects` で yukiorita 側の同じパスへ301リダイレクトします。
- Tango pro は studio-rizi のプロジェクト第1号です。Web版（`/projects/tango-pro/web/`）の正規オリジンはこのドメインで、学習データ（OPFS）もここにあります。bundleの同期先はこのリポジトリで、`website/_headers` の COOP/COEP は必須です。案内ページは `/tango-pro-migration/`。yukiorita 側の同じパスはここへ301リダイレクトします。
- このリポジトリ内の旧サイト用スクリプト・ドキュメント（`scripts/`、`projects/`、`ARCHITECTURE.md` 等）は移行前の履歴です。現行の個人サイトの一次情報は `oriyu90/yukiorita` と common-rules-document を参照してください。
