const NOTION_TOKEN = process.env.NOTION_TOKEN;
const VISIT_DB = "33f03c65aaa581faae13de953362d72c";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  // ── GET: return stats ─────────────────────────────────────────────────────
  if (req.method === "GET") {
    let allResults = [];
    let cursor = undefined;
    // Paginate through all records (Notion max 100/page)
    while (true) {
      const body = { page_size: 100, sorts: [{ timestamp: "created_time", direction: "descending" }] };
      if (cursor) body.start_cursor = cursor;
      const r = await fetch(`https://api.notion.com/v1/databases/${VISIT_DB}/query`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${NOTION_TOKEN}`,
          "Content-Type": "application/json",
          "Notion-Version": "2022-06-28",
        },
        body: JSON.stringify(body),
      });
      const data = await r.json();
      allResults = allResults.concat(data.results || []);
      if (!data.has_more) break;
      cursor = data.next_cursor;
    }

    const total = allResults.length;

    // Count per IP
    const ipCount = {};
    for (const page of allResults) {
      const ip = page.properties["IP"]?.title?.[0]?.plain_text || "unknown";
      ipCount[ip] = (ipCount[ip] || 0) + 1;
    }

    const top10 = Object.entries(ipCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([ip, count]) => ({ ip, count }));

    return res.status(200).json({ total, top10 });
  }

  // ── POST: log a visit ─────────────────────────────────────────────────────
  if (req.method === "POST") {
    // Real IP: check forwarded headers (Vercel sets x-forwarded-for)
    const ip =
      (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
      req.headers["x-real-ip"] ||
      req.socket?.remoteAddress ||
      "unknown";

    const ua = (req.headers["user-agent"] || "").slice(0, 200);
    const page = (req.body?.page || "/").slice(0, 100);

    await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${NOTION_TOKEN}`,
        "Content-Type": "application/json",
        "Notion-Version": "2022-06-28",
      },
      body: JSON.stringify({
        parent: { database_id: VISIT_DB },
        properties: {
          IP: { title: [{ text: { content: ip } }] },
          UA: { rich_text: [{ text: { content: ua } }] },
          页面: { rich_text: [{ text: { content: page } }] },
        },
      }),
    }).catch(() => {});

    return res.status(200).json({ ok: true });
  }

  return res.status(405).end();
}
