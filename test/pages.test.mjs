// 書き出したトップページ (index.html・en/index.html・sitemap.xml) が元と食い違っていないか確かめる
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { build, ORIGIN, ARTICLES } from "../scripts/build-pages.mjs";

for (const [file, body] of build()) {
  const cur = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  assert.equal(cur, body, `${file} is out of date. Run: node scripts/build-pages.mjs`);
}
const en = readFileSync(new URL("../en/index.html", import.meta.url), "utf8");
assert.match(en, /<html lang="en"/);
const visible = en.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, "").replace(/>日本語</, "");
assert.ok(!/[ぁ-んァ-ン]/.test(visible), "Japanese text left in en/index.html");
assert.match(en, /src="\.\.\/top\.js"/);
assert.match(en, /href="\.\.\/app\.html\?lang=en"/);

// 日本語だけの読み物ページ: 日本語のトップから辿れて、英語版には出さない
const ja = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const map = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
assert.doesNotMatch(en, /data-only|miken-shiwa/);
for (const path of ARTICLES) {
  assert.ok(ja.includes(`href="${path}"`), `no link to ${path} in index.html`);
  assert.ok(map.includes(`<loc>${ORIGIN + path}</loc>`), `${path} is not in sitemap.xml`);
  const dir = new URL(`../${path}`, import.meta.url);
  const html = readFileSync(new URL("index.html", dir), "utf8");
  assert.ok(html.includes(`<link rel="canonical" href="${ORIGIN + path}">`));
  // スクリプトも外部の読み込みも持たないページに保つ
  assert.ok(html.includes(`content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"`));
  assert.ok(html.includes('<meta name="referrer" content="no-referrer">'));
  assert.doesNotMatch(html, /<script|\ssrc=|rel="stylesheet"/i);
  // 相対リンクと OGP 画像の先があること
  for (const [, ref] of html.matchAll(/\shref="([^"]+)"/g)) {
    if (/^https?:/.test(ref)) continue;
    const [target, hash] = ref.split("#");
    let file = target.split("?")[0];
    if (file.endsWith("/")) file += "index.html";
    const url = new URL(file || "index.html", dir);
    assert.ok(existsSync(url), `broken link in ${path}: ${ref}`);
    // ページ内の飛び先 (出典の番号やトップの節) もあること
    if (hash) assert.ok(readFileSync(url, "utf8").includes(`id="${hash}"`), `missing anchor in ${path}: ${ref}`);
  }
  const img = html.match(/<meta property="og:image" content="([^"]+)">/)[1];
  assert.ok(img.startsWith(ORIGIN) && existsSync(new URL(`../${img.slice(ORIGIN.length)}`, import.meta.url)));
}

// Google Search Console の所有権確認ファイル。消すか中身を変えると確認が外れるので、そのまま残す
const verification = "google350a8e2939299db2.html";
assert.equal(readFileSync(new URL(`../${verification}`, import.meta.url), "utf8"), `google-site-verification: ${verification}`);
assert.ok(!build().some(([file]) => file === verification), `${verification} must not be generated`);
console.log("pages ok");
