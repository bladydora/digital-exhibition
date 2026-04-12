const NOTION_TOKEN = process.env.NOTION_TOKEN;
const MIRROR_DB = "fc47243c945c48b6a4aacd990ff66d5e";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method === "GET") {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
    res.setHeader("Pragma", "no-cache");
    const response = await fetch(
      `https://api.notion.com/v1/databases/${MIRROR_DB}/query`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${NOTION_TOKEN}`,
          "Content-Type": "application/json",
          "Notion-Version": "2022-06-28",
        },
        body: JSON.stringify({
          sorts: [{ timestamp: "created_time", direction: "descending" }],
          page_size: 50,
          // Return public comments, or old entries that predate the 公开 field
          filter: {
            or: [
              { property: "公开", select: { equals: "公开" } },
              { property: "公开", select: { is_empty: true } },
            ],
          },
        }),
      }
    );
    const data = await response.json();
    const comments = (data.results || []).map((page) => ({
      name: page.properties["留言者"]?.rich_text?.[0]?.plain_text || "匿名访客",
      text: page.properties["留言内容"]?.title?.[0]?.plain_text || "",
      time: new Date(page.created_time).toLocaleDateString("zh-CN"),
    }));
    return res.status(200).json(comments);
  }

  if (req.method === "POST") {
    const { text, name, isPublic } = req.body;
    if (!text?.trim()) return res.status(400).json({ error: "内容不能为空" });

    const response = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${NOTION_TOKEN}`,
        "Content-Type": "application/json",
        "Notion-Version": "2022-06-28",
      },
      body: JSON.stringify({
        parent: { database_id: MIRROR_DB },
        properties: {
          留言内容: { title: [{ text: { content: text.trim() } }] },
          留言者: { rich_text: [{ text: { content: name?.trim() || "匿名访客" } }] },
          公开: { select: { name: isPublic === false ? "私下" : "公开" } },
        },
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(500).json({ error: err.message });
    }
    return res.status(200).json({ ok: true });
  }

  return res.status(405).end();
}
