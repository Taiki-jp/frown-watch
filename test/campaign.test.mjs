// 宣伝リンクの計測: 送る条件と送る中身、トップページだけに許していることを確かめる
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { countUrl, campaignParams, COUNT_ENDPOINT } from "../campaign.js";

const at = (search, over = {}) => countUrl({ hostname: "taiki-jp.github.io", pathname: "/frown-watch/", search, ...over });

// 宣伝リンクから来たときだけ送る
assert.equal(at(""), null);
assert.equal(at("?lang=en"), null);
assert.equal(at("?utm_medium=social"), null);
assert.equal(at("?utm_source="), null);
assert.equal(at("?utm_source=youtube", { hostname: "localhost" }), null);

// 送るのは、ページと流入元だけ。ほかのパラメーターは落とす
const url = new URL(at("?utm_source=youtube&utm_campaign=yt-short01&email=a%40example.com&lang=en"));
assert.equal(url.origin + url.pathname, COUNT_ENDPOINT);
assert.deepEqual([...url.searchParams.keys()], ["p", "q", "rnd"]);
assert.equal(url.searchParams.get("p"), "/frown-watch/");
assert.equal(url.searchParams.get("q"), "?utm_source=youtube&utm_campaign=yt-short01");
assert.equal(new URL(at("?utm_campaign=x", { pathname: "/frown-watch/en/index.html" })).searchParams.get("p"), "/frown-watch/en/");
assert.equal(campaignParams(`?utm_source=${"a".repeat(300)}`).get("utm_source").length, 100);

// 外への通信を許すのは、トップページの計測の画像だけ。カメラを使うページと読み物のページには許さない
const read = f => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const csp = f => read(f).match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
for (const f of ["index.html", "en/index.html"]) {
  assert.ok(csp(f).includes(`img-src 'self' data: ${COUNT_ENDPOINT};`), f);
  assert.equal(csp(f).match(/https?:/g).length, 1, f);
}
for (const f of ["app.html", "miken-shiwa/index.html"]) assert.doesNotMatch(csp(f), /https?:/, f);
for (const f of ["app.html", "app.js"]) assert.doesNotMatch(read(f), /campaign\.js|goatcounter/i, f);
console.log("campaign ok");
