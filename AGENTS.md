# studio-rizi repository guide

このリポジトリは屋号 studio-rizi のホームページ `https://studio-rizi.pages.dev/` を管理する。位置づけはプロダクト紹介と独自記事配信のサイト。基本はすべて yukiorita 側に流し、studio-rizi 側へ「ランクアップ」させるのはオーナーが認めたものだけ（例外。Tango pro が第1号）。

- 個人ポートフォリオとプロジェクト紹介サイトは 2026-12-26 に `https://yukiorita.pages.dev/`（`oriyu90/yukiorita`）へ移行済み。紹介サイトの更新はそちらで行う。
- `website/_redirects` の301（旧パス → yukiorita）は SEO と既存リンク維持のため削除しない。最低180日維持する。
- Tango pro は studio-rizi のプロジェクト第1号。Web版（`/projects/tango-pro/web/`）の正規オリジンはこのドメインで、bundle同期先もこのリポジトリ（`stage_web_for_pages.sh`）。学習データ（OPFS）がこのオリジンにあるため、Web版を他ドメインへ移さない。`website/_headers` の COOP/COEP を外さない。Web bundle は生成物なので手編集しない。
- `https://kizi.pages.dev/` は独立運用を維持し、移管しない。2026-12-31にstudio-riziのプロダクトとして掲載し、個別ページは `/products/kizi/`（本体はkizi.pages.devのまま）。
- `https://tools-pro-rizi.pages.dev/` は独立運用を維持し、移管しない。2026-12-31にstudio-riziのプロダクトとして掲載し、個別ページは `/products/tools-pro/`（本体はtools-pro-rizi.pages.devのまま）。
- 掲載するプロダクトは、どのプロダクトも個別ページ（`/products/<slug>/`）を作るのが確定事項（2026-12-31 オーナー決定）。一覧カード・10言語生成・sitemap・ニュース記事まで揃える。
- Cloudflare Pages が公開するのは `website/` のみ。`main` への push で自動デプロイされる。
- 紹介サイト運用の一次情報は `oriyu90/common-rules-document` の `common rules.md` と `STUDIO-RIZI-PROJECT-HOSTING.md`。
