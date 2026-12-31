#!/usr/bin/env node
// studio-rizi 多言語ページ生成
// 日本語ページ（website/ 直下）が正。translations/<lang>.json の置換表で
// website/<lang>/ 配下に各言語版を生成し、日本語ページにも hreflang /
// 言語切替UI / 自動誘導スクリプトを埋め込む（再実行可能・冪等）。
// 使い方: node scripts/i18n/build.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const site = join(root, 'website');
const ORIGIN = 'https://studio-rizi.pages.dev';

const LANGS = [
  { code: 'ja', name: '日本語' },
  { code: 'en', name: 'English' },
  { code: 'zh', name: '中文' },
  { code: 'pt', name: 'Português' },
  { code: 'es', name: 'Español' },
  { code: 'ar', name: 'العربية', rtl: true },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'ru', name: 'Русский' },
  { code: 'ko', name: '한국어' },
];

// 対象ページ（日本語版のパス）。'' はトップ
const PAGES = [
  '',
  'news/',
  'news/2026-12-27-tango-pro-project-1/',
  'news/2026-12-27-studio-rizi-launch/',
  'news/2026-12-26-site-migration/',
  'products/',
  'products/tango-pro/',
  'products/kizi/',
  'news/2026-12-31-kizi-product/',
  'products/tools-pro/',
  'news/2026-12-31-tools-pro-product/',
  'tango-pro-migration/',
];

const pathFor = (lang, page) => (lang === 'ja' ? `/${page}` : `/${lang}/${page}`);

// ブラウザ言語による自動誘導（言語切替UIは置かない）。
// - 日本語ページでのみ navigator.languages を見て誘導する
// - 言語版URLを直接開いた場合はその言語のまま表示する（ループ防止）
// - 旧切替UIが保存した localStorage の選択は無効化する
// - クローラーは誘導しない。Googlebot等はAccept-Languageを送らず、
//   JSレンダリング時の navigator.languages で日本語版から他言語版へ
//   飛ばされると、日本語版が正しくインデックスされない恐れがあるため。
//   各言語版の発見は hreflang 宣言と sitemap で担保する。
const REDIRECT_SCRIPT = `<script>
(function(){try{
if(/bot|crawl|spider|slurp|mediapartners|facebookexternalhit|bingpreview/i.test(navigator.userAgent||''))return;
var L=['ja','en','zh','pt','es','ar','fr','de','ru','ko'];
var p=location.pathname,m=p.match(/^\\/(en|zh|pt|es|ar|fr|de|ru|ko)(\\/|$)/);
var cur=m?m[1]:'ja',rest=m?p.slice(m[1].length+1):p;
if(rest.charAt(0)!=='/')rest='/'+rest;
try{localStorage.removeItem('studio-rizi-lang')}catch(e){}
var want=null;
if(cur==='ja'){var ls=navigator.languages||[navigator.language||''];
for(var i=0;i<ls.length;i++){var c=String(ls[i]).toLowerCase().split('-')[0];
if(L.indexOf(c)>=0){want=c;break}}}
if(want&&want!==cur){
location.replace((want==='ja'?'':'/'+want)+rest+location.search+location.hash)}
}catch(e){}})();
</script>`;

function hreflangBlock(page) {
  const lines = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l.code}" href="${ORIGIN}${pathFor(l.code, page)}">`
  );
  lines.push(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}${pathFor('ja', page)}">`);
  return `<!--i18n:hreflang-->\n${lines.join('\n')}\n<!--/i18n:hreflang-->`;
}

// SNS表示（OGP / Twitter Card）と検索向けメタの補完。
// og:locale（＋alternate）、twitter:title / twitter:description、
// robots メタを、各ページの og:title / og:description から生成して
// 全ページ・全言語にそろえる（手書き漏れ防止）。
const LOCALES = {
  ja: 'ja_JP', en: 'en_US', zh: 'zh_CN', pt: 'pt_BR', es: 'es_ES',
  ar: 'ar_AR', fr: 'fr_FR', de: 'de_DE', ru: 'ru_RU', ko: 'ko_KR',
};

function socialBlock(html, lang) {
  const get = (prop) => {
    const m = html.match(new RegExp(`<meta property="${prop}" content="([^"]*)">`));
    return m ? m[1] : '';
  };
  const title = get('og:title');
  const desc = get('og:description');
  const lines = [
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    `<meta property="og:locale" content="${LOCALES[lang]}">`,
    ...LANGS.filter((l) => l.code !== lang)
      .map((l) => `<meta property="og:locale:alternate" content="${LOCALES[l.code]}">`),
  ];
  if (title) lines.push(`<meta name="twitter:title" content="${title}">`);
  if (desc) lines.push(`<meta name="twitter:description" content="${desc}">`);
  return `<!--i18n:social-->\n${lines.join('\n')}\n<!--/i18n:social-->`;
}

function stripI18n(html) {
  return html
    .replace(/<!--i18n:redirect-->[\s\S]*?<!--\/i18n:redirect-->\n?/g, '')
    .replace(/<!--i18n:hreflang-->[\s\S]*?<!--\/i18n:hreflang-->\n?/g, '')
    .replace(/<!--i18n:social-->[\s\S]*?<!--\/i18n:social-->\n?/g, '')
    .replace(/[ \t]*<!--i18n:switcher-->[\s\S]*?<!--\/i18n:switcher-->\n?/g, '');
}

function inject(html, lang, page) {
  html = html.replace(
    /(<meta name="viewport"[^>]*>)/,
    `$1\n<!--i18n:redirect-->\n${REDIRECT_SCRIPT}\n<!--/i18n:redirect-->`
  );
  html = html.replace(
    /(<link rel="canonical"[^>]*>)/,
    `$1\n${hreflangBlock(page)}`
  );
  html = html.replace(
    /(<!--\/i18n:hreflang-->)/,
    `$1\n${socialBlock(html, lang)}`
  );
  // 構造化データの言語をページ言語に合わせる
  html = html.replaceAll('"inLanguage": "ja"', `"inLanguage": "${lang}"`);
  return html;
}

function localizeLinks(html, lang) {
  if (lang === 'ja') return html;
  // 内部リンクを言語配下へ。/projects/tango-pro/web/（Web版）と
  // /static/ /favicon は言語共通なので触らない。
  html = html.replace(/href="\/(news\/|products\/|tango-pro-migration\/)/g, `href="/${lang}/$1`);
  html = html.replace(/href="\/"/g, `href="/${lang}/"`);
  html = html.replaceAll(`${ORIGIN}/`, `${ORIGIN}/${lang}/`);
  html = html.replaceAll(`${ORIGIN}/${lang}/static/`, `${ORIGIN}/static/`);
  // 外部公式案内の言語パラメータ
  const hl = { zh: 'zh-CN', pt: 'pt-BR' }[lang] || lang;
  html = html.replace('support.google.com/android/answer/9457058?hl=ja',
    `support.google.com/android/answer/9457058?hl=${hl}`);
  const apple = { en: 'en-us', zh: 'zh-cn', pt: 'pt-br', es: 'es-es', ar: 'ar-sa', fr: 'fr-fr', de: 'de-de', ru: 'ru-ru', ko: 'ko-kr' }[lang];
  html = html.replace('support.apple.com/ja-jp/102445', `support.apple.com/${apple}/102445`);
  return html;
}

const strings = JSON.parse(readFileSync(join(root, 'scripts/i18n/strings.json'), 'utf8'));
let problems = 0;

for (const page of PAGES) {
  const srcPath = join(site, page, 'index.html');
  const jaHtml = stripI18n(readFileSync(srcPath, 'utf8'));

  // 日本語ページへ hreflang / 誘導スクリプトを埋め込む
  writeFileSync(srcPath, inject(jaHtml, 'ja', page));

  for (const { code, rtl } of LANGS.slice(1)) {
    const dictPath = join(root, 'scripts/i18n/translations', `${code}.json`);
    if (!existsSync(dictPath)) { console.error(`missing ${dictPath}`); problems++; continue; }
    const dict = JSON.parse(readFileSync(dictPath, 'utf8'));
    let html = jaHtml;
    // 長い原文から置換（短い断片が長い文の一部を壊さないように）
    const keys = Object.keys(dict).sort((a, b) => b.length - a.length);
    for (const k of keys) html = html.split(k).join(dict[k]);
    html = localizeLinks(html, code);
    html = html.replace('<html lang="ja">', `<html lang="${code}"${rtl ? ' dir="rtl"' : ''}>`);
    html = inject(html, code, page);

    // 未翻訳チェック: かな・漢字が残っていないか（中国語版の漢字は除く）
    const body = stripI18n(html).replace(/<!--[\s\S]*?-->/g, '').replaceAll('你好', '')
      .replaceAll('スタジオリジ', '').replaceAll('折田悠希', '');
    // CSV例の中国語と構造化データの固有名詞（alternateName・開発者名）は対象外
    const kana = body.match(/[ぁ-んァ-ヶ]/g);
    const kanji = code === 'zh' || code === 'ja' ? null : body.match(/[一-鿿]/g);
    if (kana || kanji) {
      console.error(`UNTRANSLATED ${code}/${page}: ${(kana || kanji).slice(0, 20).join('')}`);
      problems++;
    }
    const outPath = join(site, code, page, 'index.html');
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, html);
  }
}

// sitemap（hreflang付き）
// Google推奨形式: 各言語版を個別の <url> として列挙し、それぞれに
// 全言語版＋x-default の alternate を付ける（日本語版だけを <loc> に
// すると他言語版が sitemap 上のURLとして扱われない）。
const urls = PAGES.flatMap((page) => {
  const alts = LANGS.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${ORIGIN}${pathFor(l.code, page)}"/>`
  );
  alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${pathFor('ja', page)}"/>`);
  const altBlock = alts.join('\n');
  return LANGS.map(
    (l) => `  <url>\n    <loc>${ORIGIN}${pathFor(l.code, page)}</loc>\n${altBlock}\n  </url>`
  );
}).join('\n');
writeFileSync(join(site, 'sitemap-studio-rizi.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);

console.log(problems ? `done with ${problems} problem(s)` : 'done: all languages generated');
process.exit(problems ? 1 : 0);
