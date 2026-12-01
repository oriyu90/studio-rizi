import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const source = path => readFileSync(new URL('../website/'+path, import.meta.url),'utf8');
const base = 'https://studio-rizi.pages.dev/projects/omlx-vglim/';
const locales = [['ja','ja',''],['en','en','en/'],['zh-CN','zh-Hans','zh/'],['pt','pt','pt/']];

test('oMLX VGLIM has four crawlable localized pages, not client-side translations', () => {
  const sitemap = source('sitemap.xml');
  const descriptions = new Set();
  for (const [lang,,dir] of locales) {
    const url = base+dir;
    const html = source('projects/omlx-vglim/'+dir+'index.html');
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`));
    assert.ok(html.includes(`<meta property="og:url" content="${url}">`));
    assert.match(html, /<h1>[^<]+<\/h1>/);
    descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)[1]);
    assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${base}">`));
    for (const [,tag,aDir] of locales) {
      assert.ok(html.includes(`<link rel="alternate" hreflang="${tag}" href="${base+aDir}">`));
      assert.ok(html.includes(`<a href="${base+aDir}"`));
    }
    assert.ok(sitemap.includes(`<loc>${url}</loc>`));
    assert.match(html, /oriyu90\/omlx-vglim\/releases\/latest/);
    assert.match(html, /studio-rizi\/Ling-3\.2-Air-MLX-oQ3e/);
  }
  assert.equal(descriptions.size,4);
  for (const dir of ['','en/','zh/','pt/']) {
    assert.ok(source(dir+'index.html').includes(`href="${base}"`));
  }
});
