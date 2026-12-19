// Notify Bing, Yandex, Seznam and other IndexNow engines that pages changed.
// Usage: node scripts/indexnow.mjs            (submits every URL in the live sitemap)
//        node scripts/indexnow.mjs /services/digital-twin-solutions /about
const KEY = "0f428b2578215853cc5c81ce8f24e689";
const HOST = "manuvantar.com";
const args = process.argv.slice(2);
let urls = args.map((p) => `https://${HOST}${p}`);
if (!urls.length) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(res.status, res.statusText, `(${urls.length} URLs)`);
