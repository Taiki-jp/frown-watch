// 宣伝リンク (utm_source・utm_campaign 付き) から来たときだけ、流入元を GoatCounter に数えてもらう。
// 外部のスクリプトは読み込まず、計測用の画像を 1 回読むだけ。カメラを使う app.html からは呼ばない。
// 送り先は、トップページの CSP の img-src にも同じ URL で書いてある
export const COUNT_ENDPOINT = "https://frown-watch.goatcounter.com/count";
const KEYS = ["utm_source", "utm_campaign"];

export function campaignParams(search) {
  const from = new URLSearchParams(search), out = new URLSearchParams();
  for (const k of KEYS) { const v = from.get(k)?.trim(); if (v) out.set(k, v.slice(0, 100)); }
  return out;
}

// 数えるときは画像の URL、数えないときは null。手元で動かしたとき (localhost など) は数えない
export function countUrl({ hostname, pathname, search }) {
  if (hostname !== "taiki-jp.github.io") return null;
  const utm = campaignParams(search);
  if (!utm.size) return null;
  const q = new URLSearchParams({ p: pathname.replace(/index\.html$/, ""), q: `?${utm}`, rnd: Math.random().toString(36).slice(2) });
  return `${COUNT_ENDPOINT}?${q}`;
}

export function countVisit(loc = location) {
  const url = countUrl(loc);
  if (url) new Image().src = url;
}
