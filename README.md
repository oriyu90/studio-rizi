# studio-rizi

studio-rizi（スタジオリジ、IT・ウェブ開発の個人事業）の屋号ホームページです。プロダクトの紹介と独自記事の配信を担います。基本はすべて yukiorita 側に流し、studio-rizi 側へ「ランクアップ」させるのはオーナーが認めたものだけです（Tango pro が第1号）。

- 公開URL: https://studio-rizi.pages.dev/
- 公開対象: `website/`
- ホスティング: Cloudflare Pages（`main` への push で自動デプロイ）

## サイト構成（2026-12-27 骨組み構築）

フレームワークなしの静的HTML/CSS/JS。ビルド不要で、`website/` のファイルがそのまま公開されます。

| URL | 内容 | ファイル |
|---|---|---|
| `/` | トップ（屋号紹介・プロダクト・最新ニュース） | `website/index.html` |
| `/news/` | ニュース一覧（記事カード） | `website/news/index.html` |
| `/news/YYYY-MM-DD-slug/` | 記事詳細 | `website/news/YYYY-MM-DD-slug/index.html` |
| `/products/` | プロダクト一覧（カード） | `website/products/index.html` |
| `/products/tango-pro/` | Tango pro 詳細（概要・Web版・DL） | `website/products/tango-pro/index.html` |
| `/products/kizi/` | kizi 詳細（概要・本体リンク） | `website/products/kizi/index.html` |
| `/products/tools-pro/` | tools-pro 詳細（概要・本体リンク） | `website/products/tools-pro/index.html` |
| `/about/` | studio-riziについて | `website/about/index.html` |
| `/tango-pro-migration/` | Tango pro Web版の案内 | `website/tango-pro-migration/index.html` |

- 共通スタイル: `website/static/css/site.css`（左サイドバー＋カード型一覧、モバイルはハンバーガー）
- 共通JS: `website/static/js/site.js`（モバイルメニューの開閉）
- 多言語: 日本語（ルート）/ en / zh / pt / es / ar（RTL）/ fr / de / ru / ko。日本語ページが正で、`scripts/i18n/translations/<lang>.json` の置換表から `node scripts/i18n/build.mjs` が `website/<lang>/` 配下を生成する（hreflang・ブラウザ言語による自動誘導・sitemapも生成。言語切替UIは置かない）。本文を変更したら `scripts/i18n/strings.json` と各翻訳JSONに文字列を追加して再生成すること。生成物は手編集しない。
- 画像: `website/static/img/`（`/assets/*` は旧サイトの301対象なので使わない）
- プロダクト詳細は `/projects/*` が旧サイトの301対象のため `/products/` 配下に置く。`/news/` は既存の `/news.html` 301とは別パスで衝突しない。
- sitemap: `/sitemap.xml` は yukiorita 側への301を維持しているため、このサイトの sitemap は `website/sitemap-studio-rizi.xml`（robots.txt に両方記載）。

### 記事の追加手順

1. `docs/article-template.html` を `website/news/YYYY-MM-DD-slug/index.html` にコピーし、【要置換】をすべて置き換えて本文を書く。
2. `website/news/index.html` と `website/index.html` のカード一覧の先頭にカードを追加する（サムネイルは `thumb-a`/`thumb-b`/`thumb-c` のグラデーション＋文字が基本）。
3. 記事の文字列を `scripts/i18n/strings.json` と各翻訳JSONに追加し、`scripts/i18n/build.mjs` の `PAGES` に記事パスを足して `node scripts/i18n/build.mjs` を実行する（各言語版と sitemap が生成される）。
4. `main` へ push すると自動デプロイされる。

### プロダクトの追加手順

掲載するプロダクトは、どのプロダクトも個別ページを作るのが確定事項（2026-12-31 オーナー決定）。`website/products/<slug>/index.html` を作り（Tango pro のページが雛形）、`website/products/index.html` にカードを追加し、`scripts/i18n/build.mjs` の `PAGES` に足して10言語生成と sitemap 更新を行う。あわせてニュース記事とトップ／ニュース一覧のカードも追加する。

## 個人サイト移行（2026-12-26）

以前このドメインで公開していた個人ポートフォリオとプロジェクト紹介サイトは、[yukiorita.pages.dev](https://yukiorita.pages.dev/)（リポジトリ: `oriyu90/yukiorita`）へ移行しました。

- 旧パス（`/projects/*`、`/news.html`、`/profile.html`、`/assets/*`、旧言語別ページ `/en/news.html` 等）は `website/_redirects` で yukiorita 側の同じパスへ301リダイレクトします。
- Tango pro は studio-rizi のプロジェクト第1号です。Web版（`/projects/tango-pro/web/`）の正規オリジンはこのドメインで、学習データ（OPFS）もここにあります。bundleの同期先はこのリポジトリで、`website/_headers` の COOP/COEP は必須です。案内ページは `/tango-pro-migration/`。yukiorita 側の同じパスはここへ301リダイレクトします。
- このリポジトリ内の旧サイト用スクリプト・ドキュメント（`scripts/`、`projects/`、`ARCHITECTURE.md` 等）は移行前の履歴です。現行の個人サイトの一次情報は `oriyu90/yukiorita` と common-rules-document を参照してください。
