const NOTION_TOKEN = process.env.NOTION_TOKEN;
const WISHES_DB = "03d873fd348d4ad786b6f8635cd804b2";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).end();

  const { text, name } = req.body;
  if (!text?.trim()) return res.status(400).json({ error: "内容不能为空" });

  const response = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${NOTION_TOKEN}`,
      "Content-Type": "application/json",
      "Notion-Version": "2022-06-28",
    },
    body: JSON.stringify({
      parent: { database_id: WISHES_DB },
      properties: {
        祝福内容: { title: [{ text: { content: text.trim() } }] },
        来自: { rich_text: [{ text: { content: name?.trim() || "匿名访客" } }] },
      },
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    return res.status(500).json({ error: err.message });
  }

  return res.status(200).json({ ok: true });
}
