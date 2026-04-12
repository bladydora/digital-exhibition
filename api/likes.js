const NOTION_TOKEN = process.env.NOTION_TOKEN;
const LIKES_DB = "34b9431bba2c45b1802fb33b060a7432";

async function queryDatabase() {
  const response = await fetch(
    `https://api.notion.com/v1/databases/${LIKES_DB}/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${NOTION_TOKEN}`,
        "Content-Type": "application/json",
        "Notion-Version": "2022-06-28",
      },
      body: JSON.stringify({ page_size: 100 }),
    }
  );
  return response.json();
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method === "GET") {
    const data = await queryDatabase();
    const likes = {};
    for (const page of data.results || []) {
      const id = page.properties["图片ID"]?.title?.[0]?.plain_text;
      const count = page.properties["点赞数"]?.number ?? 0;
      if (id) likes[id] = count;
    }
    return res.status(200).json(likes);
  }

  if (req.method === "POST") {
    const { imageId, label } = req.body;
    if (!imageId) return res.status(400).json({ error: "缺少 imageId" });

    // Find existing record
    const data = await queryDatabase();
    const existing = (data.results || []).find(
      (p) => p.properties["图片ID"]?.title?.[0]?.plain_text === imageId
    );

    if (existing) {
      // Increment
      const current = existing.properties["点赞数"]?.number ?? 0;
      await fetch(`https://api.notion.com/v1/pages/${existing.id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${NOTION_TOKEN}`,
          "Content-Type": "application/json",
          "Notion-Version": "2022-06-28",
        },
        body: JSON.stringify({
          properties: { 点赞数: { number: current + 1 } },
        }),
      });
      return res.status(200).json({ count: current + 1 });
    } else {
      // Create new record
      await fetch("https://api.notion.com/v1/pages", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${NOTION_TOKEN}`,
          "Content-Type": "application/json",
          "Notion-Version": "2022-06-28",
        },
        body: JSON.stringify({
          parent: { database_id: LIKES_DB },
          properties: {
            图片ID: { title: [{ text: { content: imageId } }] },
            点赞数: { number: 1 },
            图片说明: { rich_text: [{ text: { content: label || "" } }] },
          },
        }),
      });
      return res.status(200).json({ count: 1 });
    }
  }

  return res.status(405).end();
}
