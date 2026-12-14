const FEEDS = [
  "https://www.nasa.gov/aeronautics/feed/",
  "https://www.flightglobal.com/rss",
  "https://www.aerotime.aero/feed"
];

function decode(s = "") {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ").trim();
}
function tag(block, name) {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, "i"));
  return m ? decode(m[1]) : "";
}
function attr(block, name) {
  const m = block.match(new RegExp(`${name}=["']([^"']+)["']`, "i"));
  return m ? m[1] : "";
}
function parseFeed(xml, source) {
  const chunks = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  return chunks.map((b, i) => {
    const linkTag = b.match(/<link\b[^>]*\/?>/i)?.[0] || "";
    const link = tag(b, "link") || attr(linkTag, "href") || tag(b, "guid");
    const title = tag(b, "title");
    const description = tag(b, "description") || tag(b, "summary") || tag(b, "content");
    const date = tag(b, "pubDate") || tag(b, "published") || tag(b, "updated");
    return { id: `${source}-${i}-${title.slice(0,20)}`, title, description: description.slice(0, 260), link, date, source };
  }).filter(x => x.title && x.link);
}
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=3600");
  if (req.method === "OPTIONS") return res.status(200).end();
  const all = [];
  const errors = [];
  await Promise.all(FEEDS.map(async url => {
    try {
      const response = await fetch(url, { headers: { "User-Agent": "FlightZoneNews/1.0" } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const xml = await response.text();
      const source = new URL(url).hostname.replace(/^www\./, "");
      all.push(...parseFeed(xml, source));
    } catch (e) { errors.push(`${url}: ${e.message}`); }
  }));
  const unique = [...new Map(all.map(x => [x.link, x])).values()]
    .sort((a,b) => new Date(b.date || 0) - new Date(a.date || 0))
    .slice(0, 80);
  return res.status(200).json({ items: unique, updatedAt: new Date().toISOString(), errors });
}
