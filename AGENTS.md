# studio-rizi repository guide

このリポジトリは会社（studio-rizi）用サイト `https://studio-rizi.pages.dev/` を管理する。

- 個人ポートフォリオとプロジェクト紹介サイトは 2026-12-26 に `https://yukiorita.pages.dev/`（`oriyu90/yukiorita`）へ移行済み。紹介サイトの更新はそちらで行う。
- `website/_redirects` の301（旧パス → yukiorita）は SEO と既存リンク維持のため削除しない。最低180日維持する。
- Tango pro の移行案内（`/tango-pro-migration/`）と Web版（`/projects/tango-pro/web/`）は旧オリジンの学習データ書き出し用に残す。`website/_headers` の COOP/COEP を外さない。Web bundle は生成物なので手編集しない。
- `https://kizi.pages.dev/` は独立運用を維持し、移管しない。
- Cloudflare Pages が公開するのは `website/` のみ。`main` への push で自動デプロイされる。
- 紹介サイト運用の一次情報は `oriyu90/common-rules-document` の `common rules.md` と `STUDIO-RIZI-PROJECT-HOSTING.md`。
