import { useState, useEffect, useRef } from "react";

// 可能性 is a special door — not in regular THEMES, handled separately
const THEMES = [
  {
    id: "imagination",
    zh: "想象力",
    en: "IMAGINATION",
    glyph: "◈",
    color: "#C8A2FF",
    desc: "那些让我停住脚步的画面",
    content: [
      { type: "image", id: "img-01", src: "/images/img-01.jpg" },
      { type: "image", id: "img-03", src: "/images/img-03.jpg" },
      { type: "image", id: "img-02", src: "/images/img-02.png" },
      { type: "image", id: "img-05", src: "/images/img-05.jpg" },
      { type: "image", id: "img-14", src: "/images/img-14.jpg" },
      { type: "image", id: "img-09", src: "/images/img-09.jpg" },
      { type: "image", id: "img-22", src: "/images/img-22.jpg" },
      { type: "image", id: "img-04", src: "/images/img-04.jpg" },
      { type: "image", id: "img-06", src: "/images/img-06.jpg" },
      { type: "image", id: "img-25", src: "/images/img-25.jpg" },
      { type: "image", id: "img-11", src: "/images/img-11.jpg" },
      { type: "image", id: "img-19", src: "/images/img-19.jpg" },
      { type: "image", id: "img-07", src: "/images/img-07.jpg" },
      { type: "image", id: "img-23", src: "/images/img-23.jpg" },
      { type: "image", id: "img-15", src: "/images/img-15.jpg" },
      { type: "image", id: "img-10", src: "/images/img-10.jpg" },
      { type: "image", id: "img-27", src: "/images/img-27.jpg" },
      { type: "image", id: "img-13", src: "/images/img-13.jpg" },
      { type: "image", id: "img-20", src: "/images/img-20.jpg" },
      { type: "image", id: "img-08", src: "/images/img-08.jpg" },
      { type: "image", id: "img-16", src: "/images/img-16.jpg" },
      { type: "image", id: "img-24", src: "/images/img-24.jpg" },
      { type: "image", id: "img-12", src: "/images/img-12.jpg" },
      { type: "image", id: "img-26", src: "/images/img-26.jpg" },
      { type: "image", id: "img-21", src: "/images/img-21.jpg" },
      { type: "image", id: "img-18", src: "/images/img-18.jpg" },
      { type: "image", id: "img-17", src: "/images/img-17.jpg" },
    ],
  },
  {
    id: "love",
    zh: "爱",
    en: "LOVE",
    glyph: "♡",
    color: "#FFB3C1",
    desc: "那些让我确信被爱着的瞬间",
    content: [],
  },
  {
    id: "time",
    zh: "时间",
    en: "TIME",
    glyph: "◷",
    color: "#F4C97A",
    desc: "横切面上，时间是奇怪的东西",
    content: [
      { type: "time-deco", src: "/images/time-deco.jpg" },
      { type: "dated-memory", date: "2026 · 03 · 27", text: "那个午后，阳光带着滤镜。我站在时间的虚空里，看见了三年前的岱岱，并和她拥抱。时间在流淌，而守护的力量让时间折叠。" },
      { type: "dated-memory", date: "2023 · 09", text: "小羊突然打来一个电话。十年的空间距离，在瞬间坍缩成一个点。新一轮的同频共振，从那一刻重新全量打开。" },
      { type: "time-image", src: "/images/time-flower.jpg", caption: "四季更替，我以为时间是周而复始的循环。每年四月，用滴胶封存一朵花——直到，那些原本隔着不同时间循环的花朵，被拉齐到了同一个空间里。" },
      { type: "time-glow", lines: ["也许下一次，时间就是莫比乌斯环。", "怀着耐心，等时间的下一个惊喜。"] },
    ],
  },
  {
    id: "fear",
    zh: "恐惧",
    en: "FEAR",
    glyph: "◌",
    color: "#9BB8D4",
    desc: "那些我愿意正视的黑暗",
    content: [],
  },
  {
    id: "fragments",
    zh: "碎片",
    en: "FRAGMENTS",
    glyph: "◇",
    color: "#E8C4A0",
    desc: "无法归类，但无法丢弃",
    content: [
      { type: "book", src: "/images/frag-book1.jpg", title: "《九型人格》", author: "唐·理查德·里索，拉斯·赫德森", review: "读懂自己恐惧的那一刻，是心灵震颤的" },
      { type: "passage", en: "There are no decisions; there is only interaction with what is in front of you. The decision is the result of the interaction, not something that precedes it.", zh: "没有要做的决定，有的是你和你面前的事的交互。决定是交互的结果，而不是先于它的东西。", author_en: "Michael Singer", author_zh: "迈克·辛格" },
      { type: "book", src: "/images/frag-book2.jpg", title: "《原则》", author: "瑞·达利欧", review: "不因为功利，而是看到自己如此多年都未领悟的道理，被这么简洁地呈现出来的触动" },
      { type: "book", src: "/images/frag-book3.jpg", title: "《被讨厌的勇气》", author: "岸见一郎 古贺史健", review: "问题不在于世界是什么样子，在于你是什么样子" },
      { type: "passage", en: "Until you make the unconscious conscious, it will direct your life and you will call it fate.", zh: "如果你不把无意识的东西带到意识中来，那它就会主导你的人生，而你却称其为命运。", author_en: "Carl Gustav Jung", author_zh: "卡尔·荣格" },
    ],
  },
  {
    id: "mirror",
    zh: "镜子",
    en: "MIRROR",
    glyph: "◫",
    color: "#A8C8E8",
    desc: "别人眼中的你，是另一种真实",
    content: [],
  },
  {
    id: "sound",
    zh: "声音",
    en: "SOUND",
    glyph: "♪",
    color: "#C8A8D8",
    desc: "那些让我停住的旋律",
    content: [
      { type: "song", title: "Chase The Sun", artist: "Hypersonic Music · Max Cameron", comment: "勇气，力量，和面对未知的希望。献给今天。", url: "https://c6.y.qq.com/base/fcgi-bin/u?__=Kp3gK6iZa0RX", cover: "https://cdn-images.dzcdn.net/images/cover/f945583e2b62323242a9b7aabe660410/250x250-000000-80-0-0.jpg" },
      { type: "song", title: "Love Me Tender", artist: "Elvis Presley", comment: "Love is the beginning of everything beautiful", url: "https://c6.y.qq.com/base/fcgi-bin/u?__=F4jvnaiZaq9z", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3e/63/93/3e6393fb-5fe2-1ef4-1c0d-6452919a351c/828768904824.jpg/300x300bb.jpg" },
      { type: "song", title: "怪物宣言", artist: "金玟岐", comment: "L'homme est mortel. 成为你自己吧", url: "https://c6.y.qq.com/base/fcgi-bin/u?__=GxJgGYVZaaNB", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/47/39/19/4739192b-97bf-0d59-17b3-d2799c22601a/guaiwu.jpg/300x300bb.jpg" },
      { type: "song", title: "Forever Young", artist: "竹原ピストル", comment: "昂扬恣意，永怀赤子之心", url: "https://c6.y.qq.com/base/fcgi-bin/u?__=EEVoSnkZayLl", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/6b/cd/73/6bcd73e1-42b3-9fd4-e1b9-16f811cd5681/VEATP-33973.jpg/300x300bb.jpg" },
      { type: "song", title: "All Things Bright And Beautiful", artist: "The Pancakes", comment: "我们生来清澈，也将纯粹前行", url: "https://c6.y.qq.com/base/fcgi-bin/u?__=pZBM0CVZaqed", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/22/ba/73/22ba7315-db0e-0973-40c5-452cdb768b6f/5059366660019_cover.jpg/300x300bb.jpg" },
      { type: "song", title: "簇拥烈日的花", artist: "迟里乌布 · Morerare", comment: "刻在潜意识里的印记", url: "https://c6.y.qq.com/base/fcgi-bin/u?__=fA8JGUiZadq7", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/45/fe/02/45fe0255-705a-ef35-d50f-5f9656402b6c/4894965349535.jpg/300x300bb.jpg" },
      { type: "song", title: "Amazing Grace (arr. Mercurio)", artist: "Andrea Bocelli", comment: "恩典如此浩大，连失落的灵魂也能被寻回。", url: "https://c6.y.qq.com/base/fcgi-bin/u?__=uYEL95EIaSWT", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/51/97/98/519798d7-ac2c-9cb8-9fee-4da2790ef59d/18UMGIM31310.rgb.jpg/300x300bb.jpg" },
      { type: "song", title: "越过山丘 (Live)", artist: "李雅", comment: "那个在西塘的夏日午后，Fi炸裂。纵身入火海吧，生命就是这样。", url: "https://c6.y.qq.com/base/fcgi-bin/u?__=6LajVkiZamTF", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5e/ab/77/5eab77f1-658d-a244-b029-ff3fd1979c70/000kRMad0wRO7V_7rzMKY7pbYzbw9edBxZW4d3.jpg/300x300bb.jpg" },
      { type: "song", title: "唯一", artist: "告五人", comment: "真的懂唯一。", url: "https://c6.y.qq.com/base/fcgi-bin/u?__=EYimNjLxarRF", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0c/2a/82/0c2a8255-9a53-e700-dd23-878a1825a6e2/1._1500.jpg/300x300bb.jpg" },
    ],
  },
  {
    id: "dreamlog",
    zh: "梦境",
    en: "DREAMLOG",
    glyph: "◐",
    color: "#A8B8D8",
    desc: "那些睡着后才能抵达的地方",
    content: [
      { type: "dream-entry", date: "2024 · 09 · 13", title: "日照金山", text: "黎明前，我在昏暗的教室里，与很多同学一起。有朋友送我一柜子的小玩具，放在教室里。\n突然我看到窗外的亮光，日出晨曦微露，远处的雪山披上金色。\n我很想去山上看看。\n于是我裹着单薄的衣服出发，同路有人也要上雪山，但也是各走各的路。\n终于走过很长很长的路，映着金光的雪面上有一块空地山顶豁然开朗，一尊犹如云雾和幻影的高大观音立在雪面上，背后是墨色的石壁，壁面上绕满了黑色的恶龙。而观音自在地立在恶龙之前，如出淤泥不染的水仙。再后面，是洒满金光的雪山顶。\n见天地，见众生，最终是见自己。" },
      { type: "dream-entry", date: "2025 · 11 · 12", title: null, text: "一个非常迷糊的空间里，念起两句话：迷失的人迷失了，相逢的人会再相逢。" },
      { type: "dream-image", src: "/images/img-28.jpg" },
    ],
  },
];

const POSSIBILITY_THEME = {
  id: "dream",
  zh: "可能性",
  en: "POSSIBILITY",
  glyph: "◎",
  color: "#A3D9B1",
  desc: "我还在想这一生里要去做的事",
  content: [
    { type: "wish", text: "做一套真正实用的系统，推到 GitHub——然后等那些星星慢慢亮起来。" },
    { type: "wish", text: "完成独立心理游戏 Mirror，发布。", featured: true },
    { type: "wish", text: "坦桑尼亚。大迁徙的尘土、猴面包树的剪影，站在那里什么都不用说。" },
    { type: "wish", text: "南美——马丘比丘、热带雨林、复活节岛。三个地方，一次或者分三次。" },
    { type: "wish", text: "北欧的极光。冰天雪地的夜晚" },
    { type: "wish", text: "亲手做一只风筝，带去潍坊参加风筝节，让它飞起来。" },
    { type: "wish", text: "创业。不一定要很大，但要掌握自己生活的节奏。" },
    { type: "wish", text: "在西塘开一个创意主题馆——Magic Cube。有点像梦，但梦也可以有地址。" },
    { type: "wish", text: "吃银丝粉。" },
    { type: "wish", text: "……未完待续" },
    { type: "glow", text: "人生是一种波粒二象性函数的集合，过去的每一刻已被观察而坍塌，未来的每一刻，保持在可能性的叠加态中" },
  ],
};

const DOOR_WIDTHS = [160, 140, 180, 150, 170, 145, 165];

// ── Mirror SVG ───────────────────────────────────────────────────────────────
function MirrorSVG({ color }) {
  return (
    <svg width="130" height="178" viewBox="0 0 130 178" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer ornate frame */}
      <ellipse cx="65" cy="108" rx="56" ry="72" stroke={color} strokeWidth="1.5" strokeOpacity="0.45" />
      {/* Inner mirror surface */}
      <ellipse cx="65" cy="108" rx="47" ry="63" fill={`${color}07`} stroke={color} strokeWidth="0.8" strokeOpacity="0.2" />
      {/* Top crown decoration */}
      <path d="M42 38 Q55 22 65 18 Q75 22 88 38" stroke={color} strokeWidth="1.2" strokeOpacity="0.4" fill="none" strokeLinecap="round" />
      <circle cx="65" cy="16" r="3.5" fill={color} fillOpacity="0.3" />
      <circle cx="42" cy="38" r="2" fill={color} fillOpacity="0.2" />
      <circle cx="88" cy="38" r="2" fill={color} fillOpacity="0.2" />
      {/* Side decorative curves */}
      <path d="M9 108 Q4 98 9 88" stroke={color} strokeWidth="1" strokeOpacity="0.25" fill="none" strokeLinecap="round" />
      <path d="M121 108 Q126 98 121 88" stroke={color} strokeWidth="1" strokeOpacity="0.25" fill="none" strokeLinecap="round" />
      {/* Bottom foot */}
      <path d="M50 178 Q65 170 80 178" stroke={color} strokeWidth="1.2" strokeOpacity="0.3" fill="none" strokeLinecap="round" />
      <line x1="65" y1="170" x2="65" y2="178" stroke={color} strokeWidth="1" strokeOpacity="0.25" />
      {/* Reflection glints */}
      <line x1="40" y1="78" x2="50" y2="65" stroke="white" strokeWidth="1.2" strokeOpacity="0.1" strokeLinecap="round" />
      <line x1="44" y1="92" x2="50" y2="85" stroke="white" strokeWidth="0.8" strokeOpacity="0.07" strokeLinecap="round" />
    </svg>
  );
}

// ── Mirror comment section ──────────────────────────────────────────────────
function MirrorCommentSection({ theme }) {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [isPublic, setIsPublic] = useState(true);

  useEffect(() => {
    fetch("/api/mirror", { cache: "no-store" })
      .then(r => r.json())
      .then(data => { setComments(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const submit = async () => {
    if (!text.trim()) return;
    const entry = { name: name.trim() || "匿名访客", text: text.trim(), time: new Date().toLocaleDateString("zh-CN") };
    if (isPublic) setComments(prev => [entry, ...prev]);
    setName(""); setText(""); setSubmitted(true);
    await fetch("/api/mirror", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: entry.text, name: entry.name, isPublic }),
    }).catch(() => {});
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.05)", border: `1px solid ${theme.color}35`,
    borderRadius: 8, padding: "9px 12px", color: "rgba(255,255,255,0.85)",
    fontSize: 13, fontFamily: "'Noto Serif SC', 'Cormorant Garamond', serif",
    outline: "none", width: "100%", boxSizing: "border-box",
  };

  return (
    <div style={{ padding: "0 20px 60px" }}>
      <div style={{ margin: "4px 0 28px", height: 1, background: `linear-gradient(90deg, ${theme.color}40, transparent)` }} />

      {/* Attributed quote */}
      <div style={{ marginBottom: 36, paddingLeft: 14, borderLeft: `2px solid ${theme.color}30` }}>
        <p style={{ margin: "0 0 10px", fontSize: 14, lineHeight: 1.9, color: "rgba(255,255,255,0.68)", fontStyle: "italic", letterSpacing: "0.02em" }}>
          每当两个人相遇时，实际上有六个人存在。那就是各自眼中的自己，各自在对方眼中的自己，以及各自真实的自我。
        </p>
        <div style={{ fontSize: 10, letterSpacing: "0.22em", color: theme.color, opacity: 0.5, fontFamily: "'Libre Baskerville', serif" }}>
          —— 劳伦斯·彼得
        </div>
      </div>

      {/* Flip card */}
      <div style={{ perspective: "1000px", width: "100%", marginBottom: 36 }}>
        <div
          style={{
            position: "relative", width: "100%", height: "300px",
            transformStyle: "preserve-3d",
            transition: "transform 0.85s cubic-bezier(0.4,0,0.2,1)",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            cursor: flipped ? "default" : "pointer",
          }}
          onClick={() => !flipped && setFlipped(true)}
        >
          {/* ── Front: mirror ── */}
          <div style={{
            position: "absolute", inset: 0,
            backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          }}>
            <MirrorSVG color={theme.color} />
            <div style={{ marginTop: 14, fontSize: 10, letterSpacing: "0.28em", color: theme.color, opacity: 0.38, fontFamily: "'Libre Baskerville', serif" }}>
              点击翻转
            </div>
          </div>

          {/* ── Back: form ── */}
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: "absolute", inset: 0,
              backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: `rgba(168,200,232,0.04)`,
              border: `1px solid ${theme.color}22`,
              borderRadius: 14,
              padding: "22px 18px",
              display: "flex", flexDirection: "column", gap: 10,
              boxSizing: "border-box",
            }}
          >
            {!submitted ? (
              <>
                <div style={{ fontSize: 9, letterSpacing: "0.3em", color: theme.color, opacity: 0.5, fontFamily: "'Libre Baskerville', serif" }}>
                  留下你镜子中的她
                </div>
                <input
                  value={name} onChange={e => setName(e.target.value)}
                  placeholder="你的名字（可选）" style={inputStyle}
                />
                <textarea
                  value={text} onChange={e => setText(e.target.value)}
                  placeholder="写下你眼中的她……" rows={3}
                  style={{ ...inputStyle, resize: "none", lineHeight: 1.7 }}
                />
                {/* Public checkbox */}
                <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={isPublic}
                    onChange={e => setIsPublic(e.target.checked)}
                    style={{ accentColor: theme.color, width: 14, height: 14, cursor: "pointer" }}
                  />
                  <span style={{ fontSize: 11, color: theme.color, opacity: 0.6, letterSpacing: "0.15em" }}>
                    公开留言
                  </span>
                </label>
                <button
                  onClick={submit}
                  style={{
                    background: "none", border: `1px solid ${theme.color}50`,
                    color: theme.color, padding: "10px 0", borderRadius: 8,
                    fontSize: 11, letterSpacing: "0.25em", cursor: "pointer",
                    fontFamily: "'Libre Baskerville', serif",
                  }}
                >
                  留下印象
                </button>
              </>
            ) : (
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ textAlign: "center", color: theme.color, fontSize: 13, lineHeight: 2, fontStyle: "italic", letterSpacing: "0.06em", opacity: 0.88 }}>
                  已经把你的光束，<br />反射到她的世界里 ✦
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Comments list */}
      {loading && <div style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", marginBottom: 16, fontStyle: "italic" }}>加载中…</div>}
      {!loading && comments.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {comments.map((c, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${theme.color}20`, borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ fontSize: 11, color: theme.color, opacity: 0.65, marginBottom: 6, letterSpacing: "0.05em" }}>{c.name} · {c.time}</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.7 }}>{c.text}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Fear Cloud ───────────────────────────────────────────────────────────────
// bw === bh for all bubbles → perfect circles
const FEAR_BUBBLES = [
  { id: 0,  word: "无价值感",    size: 18, bold: true,  maxHp: 3, vertical: false, bw: 84,  bh: 84  },
  { id: 1,  word: "不自由",      size: 18, bold: false, maxHp: 1, vertical: true,  bw: 84,  bh: 84  },
  { id: 2,  word: "循规蹈矩",    size: 13, bold: false, maxHp: 1, vertical: false, bw: 76,  bh: 76  },
  { id: 3,  word: "不被看见",    size: 14, bold: false, maxHp: 1, vertical: true,  bw: 88,  bh: 88  },
  { id: 4,  word: "麻木",        size: 14, bold: false, maxHp: 1, vertical: true,  bw: 56,  bh: 56  },
  { id: 5,  word: "失格",        size: 17, bold: false, maxHp: 1, vertical: true,  bw: 62,  bh: 62  },
  { id: 6,  word: "妥协",        size: 16, bold: false, maxHp: 1, vertical: false, bw: 62,  bh: 62  },
  { id: 7,  word: "停滞",        size: 13, bold: false, maxHp: 1, vertical: true,  bw: 56,  bh: 56  },
  { id: 8,  word: "被胁迫",      size: 14, bold: false, maxHp: 1, vertical: false, bw: 72,  bh: 72  },
  { id: 9,  word: "失去重要链接", size: 13, bold: true,  maxHp: 5, vertical: true,  bw: 112, bh: 112 },
  { id: 10, word: "困限于庸常",   size: 13, bold: false, maxHp: 1, vertical: false, bw: 82,  bh: 82  },
  { id: 11, word: "穷困",        size: 15, bold: false, maxHp: 1, vertical: false, bw: 60,  bh: 60  },
  { id: 12, word: "被拒绝",      size: 14, bold: false, maxHp: 1, vertical: false, bw: 70,  bh: 70  },
  { id: 13, word: "被否定",      size: 14, bold: false, maxHp: 1, vertical: false, bw: 70,  bh: 70  },
  { id: 14, word: "失去尊严",    size: 13, bold: false, maxHp: 1, vertical: false, bw: 78,  bh: 78  },
  { id: 15, word: "犯错",        size: 15, bold: false, maxHp: 1, vertical: false, bw: 60,  bh: 60  },
];

// Non-overlapping placement using seeded random + rejection sampling
const computeFearPositions = (bubbles) => {
  const W = 320, H = 545, pad = 10, gap = 9;
  // Seeded LCG — deterministic layout every call
  let s = 0x4F3A1C9B;
  const rand = () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; };
  const placed = [];
  // Place largest bubbles first for better packing
  const order = [...bubbles].map((b, i) => ({ b, orig: i })).sort((a, z) => z.b.bw - a.b.bw);
  const result = new Array(bubbles.length);
  for (const { b, orig } of order) {
    const r = b.bw / 2;
    const minX = pad + r, maxX = W - pad - r;
    const minY = pad + r, maxY = H - pad - r;
    let cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    for (let attempt = 0; attempt < 1200; attempt++) {
      const tx = minX + rand() * (maxX - minX);
      const ty = minY + rand() * (maxY - minY);
      let ok = true;
      for (const p of placed) {
        if (Math.hypot(tx - p.cx, ty - p.cy) < r + p.r + gap) { ok = false; break; }
      }
      if (ok) { cx = tx; cy = ty; break; }
    }
    placed.push({ cx, cy, r });
    result[orig] = { x: ((cx - r) / W) * 100, y: ((cy - r) / H) * 100 };
  }
  return result;
};

// 8 shard directions for burst effect
const SHARD_DIRS = [[42,0],[30,-30],[0,-42],[-30,-30],[-42,0],[-30,30],[0,42],[30,30]];

function FearCloud({ theme, visible }) {
  const init = () => {
    const pos = computeFearPositions(FEAR_BUBBLES);
    return FEAR_BUBBLES.map((b, i) => ({ ...b, hp: b.maxHp, popping: false, x: pos[i].x, y: pos[i].y }));
  };
  const [bubbles, setBubbles] = useState(init);
  const [allPopped, setAllPopped] = useState(false);

  const handleClick = (id) => {
    setBubbles(prev => {
      const b = prev.find(x => x.id === id);
      if (!b || b.popping) return prev;
      if (b.hp <= 1) {
        const withPop = prev.map(x => x.id === id ? { ...x, popping: true } : x);
        setTimeout(() => {
          setBubbles(pp => {
            const rem = pp.filter(x => x.id !== id);
            if (rem.length === 0) { setAllPopped(true); return []; }
            const pos = computeFearPositions(rem);
            return rem.map((rb, i) => ({ ...rb, x: pos[i].x, y: pos[i].y }));
          });
        }, 500);
        return withPop;
      }
      return prev.map(x => x.id === id ? { ...x, hp: x.hp - 1 } : x);
    });
  };

  const floatKf = Array.from({ length: 16 }, (_, i) => {
    const dxA = [-4,3,-2,5,-3,4,-5,2,-3,4,-2,3,-4,2,-3,4][i];
    const dyA = [-5,4,-3,-5,4,-4,3,-4,5,-3,5,-4,3,-5,4,-3][i];
    const dxB = [3,-4,4,-2,3,-3,2,-3,3,-4,3,-2,4,-3,2,-4][i];
    const dyB = [4,-3,4,3,-3,4,-3,3,-4,4,-3,4,-3,4,-3,4][i];
    const r = ((i % 3) - 1) * 0.4;
    return `@keyframes fc${i}{0%,100%{transform:translate(0,0) rotate(${r}deg);}38%{transform:translate(${dxA}px,${dyA}px) rotate(${r*0.5}deg);}72%{transform:translate(${dxB}px,${dyB}px) rotate(${-r*0.4}deg);}}`;
  }).join('');

  const shardKf = SHARD_DIRS.map(([dx, dy], j) =>
    `@keyframes fcS${j}{0%{transform:translate(0,0) scale(1);opacity:0.9;}100%{transform:translate(${dx}px,${dy}px) scale(0);opacity:0;}}`
  ).join('');

  return (
    <div style={{ padding: "20px 16px 70px" }}>
      <style>{`
        ${floatKf}
        ${shardKf}
        @keyframes fcPop{0%{transform:scale(1);opacity:1;}20%{transform:scale(1.18);opacity:0.8;}55%{transform:scale(0.08);opacity:0;}100%{transform:scale(0);opacity:0;}}
        @keyframes fcReveal{0%{opacity:0;transform:translateY(14px);}100%{opacity:1;transform:translateY(0);}}
      `}</style>
      <div style={{ position: "relative", height: 545 }}>
        {bubbles.map((b, i) => {
          const ratio = b.hp / b.maxHp;
          const borderAlpha = Math.round((0.28 + ratio * 0.45) * 255).toString(16).padStart(2, '0');
          return (
            <div
              key={b.id}
              onClick={() => handleClick(b.id)}
              style={{
                position: "absolute",
                left: `${b.x}%`, top: `${b.y}%`,
                transition: b.popping ? "none" : "left 0.88s cubic-bezier(0.4,0,0.2,1), top 0.88s cubic-bezier(0.4,0,0.2,1)",
                animation: b.popping ? "fcPop 0.5s ease forwards" : `fc${i % 16} ${4.2 + i * 0.45}s ease-in-out infinite`,
                cursor: "pointer", userSelect: "none",
                opacity: visible ? 1 : 0,
              }}
            >
              {/* Bubble with soap-bubble light effect */}
              <div style={{
                width: b.bw, height: b.bh,
                borderRadius: "50%",
                position: "relative",
                overflow: "hidden",
                background: `
                  radial-gradient(ellipse at 30% 28%, rgba(255,245,255,0.22) 0%, transparent 50%),
                  radial-gradient(ellipse at 68% 68%, rgba(175,220,255,0.15) 0%, transparent 46%),
                  ${theme.color}09
                `,
                border: `1.5px solid ${theme.color}${borderAlpha}`,
                boxShadow: `
                  0 3px 10px rgba(0,0,0,0.22),
                  inset 0 1px 0 rgba(255,255,255,0.28),
                  inset 0 -1px 0 rgba(255,255,255,0.06),
                  0 0 ${8 + ratio * 14}px ${theme.color}32
                `,
                transition: "border-color 0.3s, box-shadow 0.3s",
              }}>
                {/* Primary highlight — upper left */}
                <div style={{
                  position: "absolute", top: "10%", left: "13%",
                  width: "34%", height: "22%", borderRadius: "50%",
                  background: "radial-gradient(ellipse, rgba(255,255,255,0.48) 0%, transparent 70%)",
                  pointerEvents: "none",
                }} />
                {/* Secondary highlight — lower right */}
                <div style={{
                  position: "absolute", bottom: "14%", right: "11%",
                  width: "16%", height: "11%", borderRadius: "50%",
                  background: "radial-gradient(ellipse, rgba(255,255,255,0.22) 0%, transparent 70%)",
                  pointerEvents: "none",
                }} />
                {/* Text */}
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{
                    writingMode: b.vertical ? "vertical-rl" : "horizontal-tb",
                    display: "block",
                    fontSize: b.size,
                    fontWeight: b.bold ? 700 : 300,
                    color: theme.color,
                    opacity: 0.42 + ratio * 0.55,
                    letterSpacing: b.vertical ? "0.1em" : "0.05em",
                    textAlign: "center",
                    lineHeight: 1.2,
                    transition: "opacity 0.3s ease",
                  }}>{b.word}</span>
                </div>
              </div>
              {/* Burst shards — only when popping */}
              {b.popping && SHARD_DIRS.map(([, ], j) => (
                <div key={j} style={{
                  position: "absolute",
                  top: "50%", left: "50%",
                  width: 5, height: 5,
                  marginTop: -2.5, marginLeft: -2.5,
                  borderRadius: "50%",
                  background: theme.color,
                  pointerEvents: "none",
                  animation: `fcS${j} 0.44s ease-out forwards`,
                }} />
              ))}
            </div>
          );
        })}
        {allPopped && (
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, animation: "fcReveal 1.4s ease both" }}>
            <p style={{
              textAlign: "center", fontSize: 15, lineHeight: 2.3,
              color: theme.color, fontStyle: "italic", letterSpacing: "0.05em",
              textShadow: `0 0 10px ${theme.color}ff, 0 0 22px ${theme.color}cc, 0 0 45px ${theme.color}88, 0 0 80px ${theme.color}44`,
              fontWeight: 300, margin: 0,
            }}>
              恐惧是我们心中的阴影，<br />而勇气可以照亮它们。<br />成为你自己的小太阳。
            </p>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"
              style={{ filter: `drop-shadow(0 0 8px ${theme.color}cc) drop-shadow(0 0 20px ${theme.color}88)` }}>
              <circle cx="24" cy="24" r="9" stroke={theme.color} strokeWidth="1.5" fill={`${theme.color}22`} />
              {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = 24 + Math.cos(rad) * 13;
                const y1 = 24 + Math.sin(rad) * 13;
                const x2 = 24 + Math.cos(rad) * (i % 2 === 0 ? 21 : 18);
                const y2 = 24 + Math.sin(rad) * (i % 2 === 0 ? 21 : 18);
                return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={theme.color} strokeWidth="1.5" strokeLinecap="round" />;
              })}
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Love Poem ─────────────────────────────────────────────────────────────────
const LOVE_LINES = ["爱就是", "进入这扇门时", "你心中浮现的名字"];

function LoveTypewriter({ color }) {
  const [shown, setShown] = useState([false, false, false]);
  const [heartShown, setHeartShown] = useState(false);

  useEffect(() => {
    const delays = [400, 1200, 2100];
    const timers = delays.map((d, i) =>
      setTimeout(() => setShown(prev => { const next = [...prev]; next[i] = true; return next; }), d)
    );
    const heartTimer = setTimeout(() => setHeartShown(true), 3200);
    return () => { timers.forEach(clearTimeout); clearTimeout(heartTimer); };
  }, []);

  const glowStyle = {
    color,
    textShadow: `0 0 12px ${color}ee, 0 0 28px ${color}aa, 0 0 55px ${color}55`,
    fontFamily: "'Ma Shan Zheng', 'ZCOOL KuaiLe', cursive",
    fontWeight: 400,
    fontSize: 26,
    letterSpacing: "0.1em",
    lineHeight: 2.2,
    transition: "opacity 1.2s ease, transform 1.2s ease",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 24px 40px", minHeight: 320 }}>
      <div style={{ textAlign: "center" }}>
        {LOVE_LINES.map((line, i) => (
          <div key={i} style={{
            ...glowStyle,
            opacity: shown[i] ? 1 : 0,
            transform: shown[i] ? "translateY(0)" : "translateY(12px)",
          }}>
            {line}
          </div>
        ))}
      </div>
      {/* Heart icon — appears after all text */}
      {heartShown && (
        <div style={{ marginTop: 36, animation: "lvHeart 1s ease both" }}>
          <svg width="44" height="40" viewBox="0 0 44 40" fill="none" xmlns="http://www.w3.org/2000/svg"
            style={{ filter: `drop-shadow(0 0 8px ${color}cc) drop-shadow(0 0 20px ${color}77)` }}>
            <path d="M22 36 C22 36 3 24 3 12 C3 6.5 7.5 2 13 2 C16.5 2 19.5 3.8 22 6.5 C24.5 3.8 27.5 2 31 2 C36.5 2 41 6.5 41 12 C41 24 22 36 22 36Z"
              fill={`${color}33`} stroke={color} strokeWidth="1.2" />
          </svg>
        </div>
      )}
      <style>{`
        @keyframes lvHeart { from{opacity:0;transform:scale(0.6)} 70%{transform:scale(1.12)} to{opacity:1;transform:scale(1)} }
      `}</style>
    </div>
  );
}

// ── Gallery Room ────────────────────────────────────────────────────────────
function GalleryRoom({ theme, onClose }) {
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(null);
  const [likes, setLikes] = useState({});

  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);

  useEffect(() => {
    fetch("/api/likes").then(r => r.json()).then(data => setLikes(data || {})).catch(() => {});
  }, [theme.id]);

  const handleLike = async (imageId, label) => {
    setLikes(prev => ({ ...prev, [imageId]: (prev[imageId] || 0) + 1 }));
    await fetch("/api/likes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageId, label }),
    }).catch(() => {});
  };

  const handleClose = () => { setVisible(false); setTimeout(onClose, 500); };

  const typeIcon = { quote: "「」", memory: "♡", wish: "◈", thought: "∞", shadow: "◌", fragment: "◇", "image-placeholder": "⊡", song: "♪" };

  const isDream = theme.id === "dream";
  const isSound = theme.id === "sound";
  const isImagination = theme.id === "imagination";
  const isTime = theme.id === "time";
  const isFear = theme.id === "fear";
  const isLove = theme.id === "love";
  const isFragments = theme.id === "fragments";
  const isDreamlog = theme.id === "dreamlog";

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: isDream
        ? `radial-gradient(ellipse at 50% 30%, ${theme.color}22 0%, transparent 65%), #050508`
        : `radial-gradient(ellipse at 30% 20%, ${theme.color}1c 0%, transparent 62%), #060609`,
      display: "flex", flexDirection: "column",
      opacity: visible ? 1 : 0, transition: "opacity 0.5s ease",
      overflowY: "auto", overflowX: "hidden",
      fontFamily: "'Cormorant Garamond', 'Noto Serif SC', serif",
    }}>
      {/* Floating close button — always visible regardless of scroll position */}
      <button
        onClick={handleClose}
        style={{
          position: "fixed", top: 28, right: 20, zIndex: 110,
          background: "rgba(6,6,9,0.65)", backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          border: "1px solid rgba(255,255,255,0.14)",
          color: "rgba(255,255,255,0.55)", width: 40, height: 40,
          borderRadius: "50%", cursor: "pointer", fontSize: 18,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >×</button>
      <div style={{ padding: "32px 24px 0", paddingRight: 72, flexShrink: 0 }}>
        <div style={{ fontSize: 11, letterSpacing: "0.3em", color: theme.color, opacity: 0.7, marginBottom: 6, fontFamily: "'Libre Baskerville', serif" }}>
          {theme.id === "dream" ? "SECRET GALLERY" : `GALLERY ${String([...THEMES, POSSIBILITY_THEME].findIndex(t => t.id === theme.id) + 1).padStart(2, "0")}`}
        </div>
        <div style={{ fontSize: 44, fontWeight: 300, color: "#fff", lineHeight: 1, letterSpacing: "-0.02em" }}>{theme.zh}</div>
        <div style={{ fontSize: 12, letterSpacing: "0.25em", color: theme.color, marginTop: 6, opacity: 0.8 }}>{theme.en}</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 12, fontStyle: "italic", lineHeight: 1.6 }}>{theme.desc}</div>
      </div>
      <div style={{ margin: "24px 24px 0", height: 1, background: `linear-gradient(90deg, ${theme.color}60, transparent)`, flexShrink: 0 }} />
      {/* Scattered song layout for 声音 */}
      {isSound && (
        <div style={{ padding: "20px 20px 60px", position: "relative" }}>
          <div style={{ fontSize: 10, letterSpacing: "0.18em", color: "rgba(255,255,255,0.25)", marginBottom: 28, fontStyle: "italic", lineHeight: 1.8 }}>
            听歌链接点击后，建议用默认浏览器打开
          </div>
          {theme.content.map((item, i) => {
            const layouts = [
              { ml: "2%",  rotate: "-1.1deg", align: "left"  },
              { ml: "35%", rotate: "0.7deg",  align: "left"  },
              { ml: "5%",  rotate: "1.3deg",  align: "left"  },
              { ml: "22%", rotate: "-0.5deg", align: "left"  },
              { ml: "8%",  rotate: "0.9deg",  align: "left"  },
              { ml: "40%", rotate: "-1.4deg", align: "left"  },
              { ml: "3%",  rotate: "0.4deg",  align: "left"  },
              { ml: "28%", rotate: "-0.8deg", align: "left"  },
              { ml: "14%", rotate: "1.0deg",  align: "left"  },
            ];
            const l = layouts[i] || layouts[0];
            return (
              <div key={i} style={{
                marginLeft: l.ml,
                marginBottom: i === theme.content.length - 1 ? 0 : 44,
                transform: `rotate(${l.rotate})`,
                maxWidth: "76%",
                opacity: visible ? 1 : 0,
                transition: `opacity 0.6s ease ${0.1 + i * 0.09}s`,
                display: "flex",
                flexDirection: "row",
                alignItems: "flex-start",
                gap: 14,
              }}>
                {/* Album cover */}
                {item.cover && (
                  <img
                    src={item.cover}
                    alt={item.title}
                    style={{
                      width: 62, height: 62,
                      borderRadius: 6,
                      objectFit: "cover",
                      flexShrink: 0,
                      opacity: 0.88,
                      boxShadow: `0 2px 12px ${theme.color}28`,
                    }}
                  />
                )}
                {/* Text content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  {/* Title */}
                  <div style={{
                    fontSize: 16, fontWeight: 400,
                    color: "rgba(255,255,255,0.92)",
                    lineHeight: 1.4, marginBottom: 4,
                    letterSpacing: "0.01em",
                  }}>
                    {item.title}
                  </div>
                  {/* Artist */}
                  <div style={{
                    fontSize: 10, letterSpacing: "0.15em",
                    color: theme.color, opacity: 0.65,
                    marginBottom: 7,
                  }}>
                    {item.artist}
                  </div>
                  {/* Comment */}
                  <div style={{
                    fontSize: 12, lineHeight: 1.7,
                    color: "rgba(255,255,255,0.52)",
                    fontStyle: "italic", marginBottom: 9,
                  }}>
                    {item.comment}
                  </div>
                  {/* Link + like */}
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 5,
                        fontSize: 10, letterSpacing: "0.2em",
                        color: theme.color, opacity: 0.6,
                        textDecoration: "none",
                        borderBottom: `1px solid ${theme.color}30`,
                        paddingBottom: 1,
                      }}
                    >
                      ♪ 去听
                    </a>
                    <button
                      onClick={e => { e.stopPropagation(); handleLike(`song-${i}`, item.title); }}
                      style={{
                        background: "none", border: `1px solid ${theme.color}28`,
                        color: theme.color, borderRadius: 20,
                        padding: "3px 10px", fontSize: 11,
                        cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
                        opacity: 0.6,
                      }}
                    >
                      <span>♡</span><span>{likes[`song-${i}`] || 0}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Love gallery — typewriter poem */}
      {isLove && visible && <LoveTypewriter color={theme.color} />}

      {/* Fear gallery — interactive bubble cloud */}
      {isFear && <FearCloud theme={theme} visible={visible} />}

      {/* Time gallery — journal-style scattered layout */}
      {isTime && (
        <div style={{ padding: "28px 22px 80px", position: "relative" }}>
          {theme.content.map((item, i) => {
            const layouts = [
              { ml: "2%",  rotate: "-0.5deg", w: "82%" },
              { ml: "10%", rotate: "0.4deg",  w: "78%" },
              { ml: "1%",  rotate: "0.2deg",  w: "85%" },
              { ml: "6%",  rotate: "-0.7deg", w: "80%" },
              { ml: "14%", rotate: "0.6deg",  w: "76%" },
              { ml: "3%",  rotate: "-0.3deg", w: "83%" },
              { ml: "8%",  rotate: "0.5deg",  w: "79%" },
              { ml: "0%",  rotate: "-0.6deg", w: "86%" },
              { ml: "12%", rotate: "0.3deg",  w: "77%" },
            ];
            const l = layouts[i % layouts.length];

            if (item.type === "time-deco") {
              return (
                <div key={i} style={{
                  marginLeft: "5%", marginBottom: 64,
                  width: "78%",
                  transform: "rotate(-0.8deg)",
                  opacity: visible ? 0.82 : 0,
                  transition: `opacity 0.6s ease ${0.1 + i * 0.08}s`,
                }}>
                  <img src={item.src} alt="" style={{
                    width: "100%", display: "block",
                    borderRadius: 4,
                    objectFit: "cover",
                    boxShadow: `0 4px 24px rgba(0,0,0,0.5), 0 1px 4px ${theme.color}18`,
                  }} />
                </div>
              );
            }

            if (item.type === "time-image") {
              return (
                <div key={i} style={{
                  marginLeft: l.ml, marginBottom: 64,
                  width: l.w,
                  transform: `rotate(${l.rotate})`,
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.6s ease ${0.1 + i * 0.08}s`,
                }}>
                  <img src={item.src} alt="" style={{
                    width: "100%", display: "block",
                    borderRadius: 4,
                    objectFit: "cover",
                    boxShadow: `0 4px 24px rgba(0,0,0,0.5), 0 1px 4px ${theme.color}18`,
                  }} />
                  <p style={{
                    margin: "12px 0 0",
                    fontSize: 13, lineHeight: 1.85,
                    color: "rgba(255,255,255,0.52)",
                    fontStyle: "italic",
                    letterSpacing: "0.02em",
                  }}>{item.caption}</p>
                </div>
              );
            }

            if (item.type === "dated-memory") {
              return (
                <div key={i} style={{
                  marginLeft: l.ml, marginBottom: 64,
                  width: l.w,
                  transform: `rotate(${l.rotate})`,
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.6s ease ${0.1 + i * 0.08}s`,
                }}>
                  <div style={{
                    fontSize: 10, letterSpacing: "0.3em",
                    color: theme.color, opacity: 0.55,
                    marginBottom: 8,
                    fontFamily: "'Libre Baskerville', serif",
                  }}>{item.date}</div>
                  <p style={{
                    margin: 0,
                    fontSize: 15, lineHeight: 1.9,
                    color: "rgba(255,255,255,0.82)",
                    fontWeight: 300,
                    letterSpacing: "0.02em",
                  }}>{item.text}</p>
                </div>
              );
            }

            if (item.type === "time-glow") {
              return (
                <div key={i} style={{
                  marginLeft: "8%",
                  marginTop: 32,
                  marginBottom: 0,
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.9s ease ${0.1 + i * 0.08}s`,
                  textAlign: "left",
                }}>
                  {item.lines.map((line, j) => (
                    <div key={j} style={{
                      fontSize: 15,
                      lineHeight: 2.2,
                      fontWeight: 300,
                      letterSpacing: "0.04em",
                      color: theme.color,
                      textShadow: `0 0 12px ${theme.color}cc, 0 0 28px ${theme.color}88, 0 0 50px ${theme.color}44`,
                      fontStyle: "italic",
                    }}>{line}</div>
                  ))}
                </div>
              );
            }

            // type === "thought" (kept for fallback)
            return (
              <div key={i} style={{
                marginLeft: l.ml, marginBottom: 36,
                width: l.w,
                transform: `rotate(${l.rotate})`,
                opacity: visible ? 0.65 : 0,
                transition: `opacity 0.6s ease ${0.1 + i * 0.08}s`,
                borderLeft: `1px solid ${theme.color}28`,
                paddingLeft: 14,
              }}>
                <p style={{
                  margin: 0,
                  fontSize: 13, lineHeight: 1.85,
                  color: "rgba(255,255,255,0.7)",
                  fontWeight: 300,
                  fontStyle: "italic",
                  letterSpacing: "0.02em",
                }}>{item.text}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Scattered image layout for 想象力 */}
      {isImagination && (
        <div style={{ padding: "20px 16px 60px", position: "relative" }}>
          {theme.content.map((item, i) => {
            const layouts = [
              { ml: "2%",  rotate: "-1.2deg", w: "72%" },
              { ml: "18%", rotate: "0.8deg",  w: "68%" },
              { ml: "4%",  rotate: "1.5deg",  w: "75%" },
              { ml: "24%", rotate: "-0.6deg", w: "65%" },
              { ml: "3%",  rotate: "0.4deg",  w: "70%" },
              { ml: "30%", rotate: "-1.8deg", w: "60%" },
              { ml: "7%",  rotate: "1.1deg",  w: "73%" },
              { ml: "20%", rotate: "-0.3deg", w: "67%" },
              { ml: "1%",  rotate: "0.9deg",  w: "76%" },
              { ml: "34%", rotate: "-1.0deg", w: "58%" },
              { ml: "5%",  rotate: "1.4deg",  w: "71%" },
              { ml: "22%", rotate: "0.5deg",  w: "66%" },
              { ml: "0%",  rotate: "-0.7deg", w: "74%" },
              { ml: "28%", rotate: "1.2deg",  w: "64%" },
              { ml: "9%",  rotate: "-1.5deg", w: "70%" },
              { ml: "15%", rotate: "0.6deg",  w: "69%" },
              { ml: "3%",  rotate: "-0.4deg", w: "75%" },
              { ml: "32%", rotate: "1.0deg",  w: "59%" },
              { ml: "6%",  rotate: "-1.3deg", w: "72%" },
              { ml: "23%", rotate: "0.3deg",  w: "65%" },
              { ml: "1%",  rotate: "1.6deg",  w: "73%" },
              { ml: "37%", rotate: "-0.5deg", w: "56%" },
              { ml: "10%", rotate: "0.7deg",  w: "70%" },
              { ml: "19%", rotate: "-1.1deg", w: "67%" },
              { ml: "4%",  rotate: "-0.8deg", w: "74%" },
              { ml: "26%", rotate: "1.3deg",  w: "63%" },
              { ml: "2%",  rotate: "0.2deg",  w: "76%" },
              { ml: "12%", rotate: "-0.9deg", w: "71%" },
            ];
            const l = layouts[i] || layouts[i % layouts.length];
            return (
              <div key={item.id} style={{
                marginLeft: l.ml,
                marginBottom: i === theme.content.length - 1 ? 0 : 36,
                transform: `rotate(${l.rotate})`,
                width: l.w,
                opacity: visible ? 1 : 0,
                transition: `opacity 0.5s ease ${0.06 + i * 0.055}s`,
              }}>
                <img
                  src={item.src}
                  alt=""
                  style={{
                    width: "100%",
                    display: "block",
                    borderRadius: 4,
                    objectFit: "cover",
                    boxShadow: `0 4px 24px rgba(0,0,0,0.55), 0 1px 4px ${theme.color}18`,
                  }}
                />
                <div style={{ marginTop: 8, display: "flex", justifyContent: "flex-end" }}>
                  <button
                    onClick={e => { e.stopPropagation(); handleLike(item.id, item.id); }}
                    style={{
                      background: "none",
                      border: `1px solid ${theme.color}30`,
                      color: theme.color,
                      borderRadius: 20,
                      padding: "4px 12px",
                      fontSize: 11,
                      cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 5,
                      opacity: 0.7,
                      letterSpacing: "0.05em",
                    }}
                  >
                    <span>♡</span>
                    <span>{likes[item.id] || 0}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Scattered wish layout for 可能性 */}
      {isDream && (
        <div style={{ padding: "20px 20px 60px", position: "relative" }}>
          {theme.content.map((item, i) => {
            const layouts = [
              { ml: "2%",  rotate: "-1.2deg", size: 15, op: 0.85 },
              { ml: "42%", rotate: "0.9deg",  size: 13, op: 0.65 },
              { ml: "6%",  rotate: "1.4deg",  size: 16, op: 0.88 },
              { ml: "28%", rotate: "-0.6deg", size: 14, op: 0.75 },
              { ml: "4%",  rotate: "0.4deg",  size: 15, op: 0.82 },
              { ml: "48%", rotate: "-1.7deg", size: 13, op: 0.62 },
              { ml: "10%", rotate: "1.1deg",  size: 16, op: 0.90 },
              { ml: "33%", rotate: "-0.8deg", size: 14, op: 0.78 },
              { ml: "18%", rotate: "0.6deg",  size: 15, op: 0.80 },
              { ml: "8%",  rotate: "0deg",    size: 12, op: 0.40 },
            ];
            const l = layouts[i] || layouts[0];

            if (item.type === "glow") {
              return (
                <div key={i} style={{
                  marginLeft: "5%",
                  marginTop: 28,
                  marginBottom: 0,
                  maxWidth: "85%",
                  opacity: visible ? 1 : 0,
                  transition: `opacity 1s ease ${0.1 + i * 0.1}s`,
                }}>
                  <p style={{
                    margin: 0,
                    fontSize: 14, lineHeight: 2.0,
                    fontWeight: 300,
                    fontStyle: "italic",
                    letterSpacing: "0.04em",
                    color: theme.color,
                    textShadow: `0 0 10px ${theme.color}cc, 0 0 24px ${theme.color}88, 0 0 48px ${theme.color}44`,
                  }}>{item.text}</p>
                </div>
              );
            }

            return (
              <div key={i} style={{
                marginLeft: l.ml,
                marginBottom: i === theme.content.length - 1 ? 0 : 52,
                transform: `rotate(${l.rotate})`,
                opacity: visible ? l.op : 0,
                transition: `opacity 0.6s ease ${0.1 + i * 0.1}s, transform 0.6s ease ${0.1 + i * 0.1}s`,
                maxWidth: "72%",
              }}>
                <span style={{ color: theme.color, fontSize: 11, opacity: 0.5, marginRight: 8 }}>◈</span>
                <span style={{
                  fontSize: item.featured ? l.size + 6 : l.size,
                  color: item.featured ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.82)",
                  fontWeight: item.featured ? 500 : 300,
                  lineHeight: 1.7,
                  letterSpacing: item.featured ? "0.01em" : "0.02em",
                  fontStyle: i === theme.content.length - 1 ? "italic" : "normal",
                }}>{item.text}</span>
                {item.type === "wish" && (
                  <div style={{ marginTop: 8 }}>
                    <button
                      onClick={e => { e.stopPropagation(); handleLike(`wish-${i}`, item.text); }}
                      style={{
                        background: "none", border: `1px solid ${theme.color}28`,
                        color: theme.color, borderRadius: 20,
                        padding: "3px 10px", fontSize: 11,
                        cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4,
                        opacity: 0.55,
                      }}
                    >
                      <span>♡</span><span>{likes[`wish-${i}`] || 0}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Fragments gallery — books + passages */}
      {isFragments && (
        <div style={{ padding: "28px 20px 80px" }}>
          <style>{`
            @keyframes fragFadeUp {
              from { opacity: 0; transform: translateY(18px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
          {theme.content.map((item, i) => (
            <div
              key={i}
              style={{
                marginBottom: i < theme.content.length - 1 ? 44 : 0,
                opacity: visible ? 1 : 0,
                animation: visible ? `fragFadeUp 0.65s ease both` : "none",
                animationDelay: `${0.12 + i * 0.14}s`,
              }}
            >
              {item.type === "book" ? (
                /* Book card */
                <div style={{
                  display: "flex", gap: 18, alignItems: "flex-start",
                  background: "rgba(255,255,255,0.03)",
                  border: `1px solid ${theme.color}22`,
                  borderRadius: 14, padding: "18px 16px",
                }}>
                  {/* Cover */}
                  <div style={{ flexShrink: 0 }}>
                    <img
                      src={item.src}
                      alt={item.title}
                      style={{
                        width: 72, height: 100, objectFit: "cover",
                        borderRadius: 6,
                        boxShadow: `0 4px 16px rgba(0,0,0,0.45), 2px 0 6px ${theme.color}18`,
                        display: "block",
                      }}
                    />
                  </div>
                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 16, fontWeight: 500, color: "rgba(255,255,255,0.90)", marginBottom: 5, letterSpacing: "0.02em", fontFamily: "'Noto Serif SC', serif" }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 10, letterSpacing: "0.18em", color: theme.color, opacity: 0.55, marginBottom: 12, fontFamily: "'Libre Baskerville', serif" }}>
                      {item.author}
                    </div>
                    <p style={{
                      margin: "0 0 14px", fontSize: 13, lineHeight: 1.85,
                      color: "rgba(255,255,255,0.58)", fontStyle: "italic",
                      borderLeft: `2px solid ${theme.color}30`, paddingLeft: 10,
                    }}>
                      {item.review}
                    </p>
                    <button
                      onClick={e => { e.stopPropagation(); handleLike(`frag-${i}`, item.title); }}
                      style={{ background: "none", border: `1px solid ${theme.color}28`, color: theme.color, borderRadius: 20, padding: "4px 12px", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, opacity: 0.6 }}
                    >
                      <span>♡</span><span>{likes[`frag-${i}`] || 0}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Passage block */
                <div style={{
                  padding: "22px 18px",
                  borderTop: `1px solid ${theme.color}20`,
                  borderBottom: `1px solid ${theme.color}20`,
                }}>
                  {/* English */}
                  <p style={{
                    margin: "0 0 14px",
                    fontSize: 12, lineHeight: 1.9, letterSpacing: "0.04em",
                    color: "rgba(255,255,255,0.32)", fontStyle: "italic",
                    fontFamily: "'Cormorant Garamond', 'Libre Baskerville', serif",
                  }}>
                    {item.en}
                  </p>
                  {/* Chinese */}
                  <p style={{
                    margin: "0 0 16px",
                    fontSize: 14, lineHeight: 1.95, letterSpacing: "0.03em",
                    color: "rgba(255,255,255,0.75)",
                    fontFamily: "'Noto Serif SC', serif",
                  }}>
                    {item.zh}
                  </p>
                  {/* Attribution + like */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ fontSize: 10, letterSpacing: "0.22em", color: theme.color, opacity: 0.45, fontFamily: "'Libre Baskerville', serif" }}>
                      —— {item.author_zh} · {item.author_en}
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); handleLike(`frag-${i}`, item.author_zh); }}
                      style={{ background: "none", border: `1px solid ${theme.color}28`, color: theme.color, borderRadius: 20, padding: "4px 12px", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, opacity: 0.6, flexShrink: 0 }}
                    >
                      <span>♡</span><span>{likes[`frag-${i}`] || 0}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Dreamlog gallery — journal dream entries */}
      {isDreamlog && (
        <div style={{ padding: "28px 22px 80px" }}>
          <style>{`
            @keyframes dreamFadeUp {
              from { opacity: 0; transform: translateY(16px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>

          {/* Subtitle annotation */}
          <div style={{
            textAlign: "center", marginBottom: 40,
            opacity: visible ? 1 : 0,
            animation: visible ? "dreamFadeUp 0.8s ease both" : "none",
            animationDelay: "0.1s",
          }}>
            <p style={{
              fontSize: 12, letterSpacing: "0.18em", lineHeight: 2,
              color: `${theme.color}90`, fontStyle: "italic",
              fontFamily: "'Cormorant Garamond', 'Noto Serif SC', serif",
            }}>
              梦是未来的我与现在的我对话的通道
            </p>
            <div style={{ width: 32, height: 1, background: `${theme.color}40`, margin: "12px auto 0" }} />
          </div>

          {theme.content.map((item, i) => {
            if (item.type === "dream-entry") return (
              <div key={i} style={{
                marginBottom: 48,
                opacity: visible ? 1 : 0,
                animation: visible ? "dreamFadeUp 0.7s ease both" : "none",
                animationDelay: `${0.2 + i * 0.15}s`,
              }}>
                {/* Date + title */}
                <div style={{
                  display: "flex", alignItems: "center", gap: 10, marginBottom: 18,
                }}>
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: theme.color, opacity: 0.6, flexShrink: 0 }} />
                  <span style={{
                    fontSize: 10, letterSpacing: "0.22em",
                    color: theme.color, opacity: 0.65,
                    fontFamily: "'Libre Baskerville', serif",
                  }}>
                    {item.date}{item.title ? ` · ${item.title}` : ""}
                  </span>
                </div>
                {/* Dream text */}
                <div style={{ paddingLeft: 14, borderLeft: `1px solid ${theme.color}25` }}>
                  {item.text.split("\n").map((line, j) => (
                    <p key={j} style={{
                      margin: j < item.text.split("\n").length - 1 ? "0 0 14px" : 0,
                      fontSize: 14, lineHeight: 2, letterSpacing: "0.04em",
                      color: j === item.text.split("\n").length - 1
                        ? `${theme.color}CC`
                        : "rgba(255,255,255,0.72)",
                      fontStyle: j === item.text.split("\n").length - 1 ? "italic" : "normal",
                      fontFamily: "'Noto Serif SC', serif",
                    }}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            );

            if (item.type === "dream-image") return (
              <div key={i} style={{
                marginTop: 8,
                opacity: visible ? 1 : 0,
                animation: visible ? "dreamFadeUp 0.8s ease both" : "none",
                animationDelay: `${0.2 + i * 0.15}s`,
              }}>
                <div style={{ width: 32, height: 1, background: `${theme.color}30`, margin: "0 auto 24px" }} />
                <img
                  src={item.src}
                  alt=""
                  style={{
                    width: "100%", borderRadius: 10, display: "block",
                    boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 40px ${theme.color}18`,
                    filter: "brightness(0.88) saturate(0.85)",
                  }}
                />
              </div>
            );

            return null;
          })}
        </div>
      )}

      {/* Standard card layout for all other rooms */}
      {!isDream && !isSound && !isImagination && !isTime && !isFear && !isLove && !isFragments && !isDreamlog && <div style={{ padding: "28px 20px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
        {theme.content.map((item, i) => (
          <div key={i} onClick={() => item.type !== "song" && setActiveIdx(activeIdx === i ? null : i)} style={{
            background: activeIdx === i ? `linear-gradient(135deg, ${theme.color}22, ${theme.color}0a)` : "rgba(255,255,255,0.03)",
            border: `1px solid ${activeIdx === i ? theme.color + "50" : "rgba(255,255,255,0.06)"}`,
            borderRadius: 12, padding: "20px", cursor: item.type === "song" ? "default" : "pointer",
            transition: "all 0.3s ease",
            transform: `translateX(${visible ? 0 : -20}px)`, opacity: visible ? 1 : 0,
            transitionDelay: `${0.1 + i * 0.08}s`,
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <span style={{ color: theme.color, fontSize: 16, opacity: 0.7, flexShrink: 0, marginTop: 2 }}>{typeIcon[item.type] || "·"}</span>
              <div style={{ flex: 1 }}>
                {item.type === "image-placeholder" ? (
                  <div>
                    <div style={{ fontSize: 11, letterSpacing: "0.2em", color: theme.color, opacity: 0.6, marginBottom: 8 }}>{item.label}</div>
                    <div style={{ border: `1px dashed ${theme.color}40`, borderRadius: 8, height: 100, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.2)", fontSize: 12, fontStyle: "italic" }}>{item.hint}</div>
                    <button
                      onClick={e => { e.stopPropagation(); handleLike(item.label, item.hint); }}
                      style={{
                        marginTop: 10, background: "none",
                        border: `1px solid ${theme.color}30`,
                        color: theme.color, borderRadius: 20,
                        padding: "5px 14px", fontSize: 12,
                        cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                        transition: "all 0.2s ease",
                      }}
                    >
                      <span>♡</span>
                      <span>{likes[item.label] || 0}</span>
                    </button>
                  </div>
                ) : item.type === "song" ? (
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 400, color: "rgba(255,255,255,0.92)", marginBottom: 5 }}>{item.title}</div>
                    <div style={{ fontSize: 11, letterSpacing: "0.2em", color: theme.color, opacity: 0.75, marginBottom: 10 }}>{item.artist}</div>
                    <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: "rgba(255,255,255,0.55)", fontStyle: "italic" }}>{item.desc}</p>
                  </div>
                ) : (
                  <p style={{ margin: 0, fontSize: 16, lineHeight: 1.75, color: "rgba(255,255,255,0.82)", fontWeight: 300, letterSpacing: "0.02em" }}>{item.text}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>}
      {theme.id === "mirror" && <MirrorCommentSection theme={theme} />}
      {theme.id !== "mirror" && <div style={{ height: 60 }} />}
      <div style={{ position: "fixed", right: -20, bottom: 40, fontSize: 180, color: theme.color, opacity: isDream ? 0.012 : 0.03, pointerEvents: "none", fontFamily: "serif", lineHeight: 1 }}>{theme.glyph}</div>
    </div>
  );
}

// ── Birthday Cake ───────────────────────────────────────────────────────────
function BirthdayCake({ onCandleLit }) {
  const [lit, setLit] = useState(() => {
    try { return !!localStorage.getItem("museum-candle-lit"); } catch { return false; }
  });
  const [showMessage, setShowMessage] = useState(() => {
    try { return !!localStorage.getItem("museum-candle-lit"); } catch { return false; }
  });
  const [flickerOn, setFlickerOn] = useState(true);

  // Candle flame flicker
  useEffect(() => {
    if (!lit) return;
    const t = setInterval(() => setFlickerOn(v => Math.random() > 0.15 ? true : !v), 120);
    return () => clearInterval(t);
  }, [lit]);

  const lightCandle = () => {
    if (lit) return;
    setLit(true);
    setTimeout(() => setShowMessage(true), 800);
    try { localStorage.setItem("museum-candle-lit", "1"); } catch {}
    onCandleLit();
  };

  const flameColor = flickerOn ? "#FFD700" : "#FFA500";

  return (
    <div style={{
      position: "absolute", left: "50%", transform: "translateX(-50%)",
      top: 5900, width: 260, textAlign: "center",
      fontFamily: "'Cormorant Garamond', 'Noto Serif SC', serif",
    }}>
      {/* Cake SVG */}
      <div style={{ position: "relative", display: "inline-block", cursor: lit ? "default" : "pointer" }}>
        <svg width="180" height="160" viewBox="0 0 180 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Plate */}
          <ellipse cx="90" cy="148" rx="78" ry="8" fill="rgba(255,255,255,0.06)" />
          {/* Cake bottom layer */}
          <rect x="22" y="98" width="136" height="48" rx="6" fill="#2a1a2e" stroke="rgba(200,162,255,0.25)" strokeWidth="1" />
          {/* Frosting bottom */}
          <path d="M22 104 Q34 96 46 104 Q58 96 70 104 Q82 96 94 104 Q106 96 118 104 Q130 96 142 104 Q154 96 158 104 L158 98 Q142 90 128 98 Q114 90 100 98 Q86 90 72 98 Q58 90 44 98 Q30 90 22 98 Z" fill="rgba(200,162,255,0.15)" />
          {/* Cake top layer */}
          <rect x="38" y="62" width="104" height="40" rx="5" fill="#1e1228" stroke="rgba(200,162,255,0.2)" strokeWidth="1" />
          {/* Frosting top */}
          <path d="M38 68 Q50 60 62 68 Q74 60 86 68 Q98 60 110 68 Q122 60 134 68 Q142 60 142 68 L142 62 Q128 54 114 62 Q100 54 86 62 Q72 54 58 62 Q44 54 38 62 Z" fill="rgba(200,162,255,0.12)" />
          {/* Candle */}
          <rect x="83" y="30" width="14" height="36" rx="3" fill="#3d2050" stroke="rgba(200,162,255,0.3)" strokeWidth="1" />
          {/* Candle stripes */}
          <line x1="83" y1="42" x2="97" y2="42" stroke="rgba(200,162,255,0.2)" strokeWidth="1.5" />
          <line x1="83" y1="52" x2="97" y2="52" stroke="rgba(200,162,255,0.2)" strokeWidth="1.5" />
          {/* Wick */}
          <line x1="90" y1="30" x2="90" y2="24" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />

          {/* Flame (only when lit) */}
          {lit && (
            <g>
              {/* Outer glow */}
              <ellipse cx="90" cy="18" rx="12" ry="14" fill={flameColor} opacity="0.15" />
              {/* Flame body */}
              <path d="M90 28 C86 22 84 16 88 10 C89 7 90 4 90 2 C90 4 91 7 92 10 C96 16 94 22 90 28 Z" fill={flameColor} opacity={flickerOn ? 0.95 : 0.7} />
              {/* Inner flame */}
              <path d="M90 26 C88 22 87 18 89 13 C89.5 11 90 9 90 8 C90 9 90.5 11 91 13 C93 18 92 22 90 26 Z" fill="#FFF8DC" opacity={flickerOn ? 0.9 : 0.6} />
            </g>
          )}

          {/* Click target on wick (when not lit) */}
          {!lit && (
            <ellipse cx="90" cy="24" rx="14" ry="14" fill="transparent" onClick={lightCandle} style={{ cursor: "pointer" }} />
          )}
        </svg>

        {/* Glow behind cake when lit */}
        {lit && (
          <div style={{
            position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
            width: 80, height: 80,
            background: "radial-gradient(ellipse, rgba(255,215,0,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
            transition: "opacity 0.8s ease",
          }} />
        )}
      </div>

      {/* Hint text when not lit */}
      {!lit && (
        <div onClick={lightCandle} style={{ marginTop: 8, fontSize: 11, letterSpacing: "0.2em", color: "rgba(255,255,255,0.2)", cursor: "pointer", fontFamily: "'Libre Baskerville', serif" }}>
          点燃蜡烛
        </div>
      )}

      {/* Birthday message */}
      {showMessage && (
        <div style={{
          marginTop: 24,
          fontSize: 16,
          color: "rgba(255,215,0,0.85)",
          letterSpacing: "0.05em",
          lineHeight: 1.8,
          fontStyle: "italic",
          animation: "fadeUp 1s ease both",
        }}>
          2026年4月12日<br />
          <span style={{ fontSize: 18, color: "rgba(255,230,100,0.95)" }}>祝她生日快乐</span>
        </div>
      )}

    </div>
  );
}

// ── Possibility Door (secret, unlocked only after birthday wish) ─────────────
function PossibilityDoor({ unlocked, onEnter }) {
  const [isLit, setIsLit] = useState(false);
  const [pulse, setPulse] = useState(false);
  const theme = POSSIBILITY_THEME;
  const doorW = 160;
  const doorH = doorW * 2.1;
  const offsetX = (window.innerWidth - doorW) / 2;

  useEffect(() => {
    if (!unlocked) return;
    const interval = setInterval(() => {
      if (Math.random() > 0.55) {
        setIsLit(true);
        setPulse(true);
        setTimeout(() => setPulse(false), 1200);
        setTimeout(() => setIsLit(false), 3000 + Math.random() * 2000);
      }
    }, 1500 + Math.random() * 1500);
    return () => clearInterval(interval);
  }, [unlocked]);

  return (
    <div
      onClick={() => unlocked && isLit && onEnter(theme)}
      style={{
        position: "absolute", left: offsetX, top: 6340,
        width: doorW, height: doorH,
        cursor: unlocked && isLit ? "pointer" : "default",
      }}
    >
      <div style={{
        position: "absolute", inset: 0,
        border: `2px solid ${isLit ? theme.color : "rgba(255,255,255,0.04)"}`,
        borderRadius: "50% 50% 0 0 / 20% 20% 0 0",
        transition: "border-color 0.8s ease, box-shadow 0.8s ease",
        boxShadow: isLit ? `0 0 24px ${theme.color}70, inset 0 0 30px ${theme.color}18` : "none",
      }} />
      <div style={{
        position: "absolute", inset: 4,
        background: isLit ? `radial-gradient(ellipse at 50% 80%, ${theme.color}22, transparent 70%)` : "rgba(0,0,0,0.5)",
        borderRadius: "46% 46% 0 0 / 18% 18% 0 0",
        transition: "background 0.8s ease",
      }} />
      <div style={{
        position: "absolute", top: "35%", left: "50%",
        transform: "translate(-50%, -50%)",
        fontSize: doorW * 0.28,
        color: isLit ? theme.color : "rgba(255,255,255,0.04)",
        transition: "color 0.8s ease",
        fontFamily: "serif",
        animation: pulse ? "doorPulse 1.2s ease" : "none",
      }}>{theme.glyph}</div>
      <div style={{
        position: "absolute", bottom: -28, left: "50%",
        transform: "translateX(-50%)",
        fontSize: 10, letterSpacing: "0.25em",
        color: isLit ? theme.color : "rgba(255,255,255,0.06)",
        whiteSpace: "nowrap",
        transition: "color 0.8s ease",
        fontFamily: "'Libre Baskerville', serif",
      }}>{theme.zh}</div>
      <div style={{
        position: "absolute", bottom: 0, left: -8, right: -8, height: 1,
        background: isLit ? `linear-gradient(90deg, transparent, ${theme.color}80, transparent)` : "rgba(255,255,255,0.02)",
        transition: "background 0.8s ease",
      }} />
    </div>
  );
}

// ── Dark decorative door ────────────────────────────────────────────────────
function DarkDoor({ index, baseY }) {
  const doorW = DOOR_WIDTHS[(index * 3 + 1) % DOOR_WIDTHS.length] * 0.5;
  const doorH = doorW * 2.1;
  const offsetX = (((index * 73.1 + 29) % 100) / 100) * (window.innerWidth - doorW - 32) + 16;
  return (
    <div style={{ position: "absolute", left: offsetX, top: baseY, width: doorW, height: doorH, pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, border: "1px solid rgba(255,255,255,0.03)", borderRadius: "50% 50% 0 0 / 20% 20% 0 0" }} />
      <div style={{ position: "absolute", inset: 4, background: "rgba(0,0,0,0.45)", borderRadius: "46% 46% 0 0 / 18% 18% 0 0" }} />
      <div style={{ position: "absolute", bottom: 0, left: -8, right: -8, height: 1, background: "rgba(255,255,255,0.02)" }} />
    </div>
  );
}

// ── Floating lit door ───────────────────────────────────────────────────────
function FloatingDoor({ theme, baseY, index, onEnter }) {
  const [isLit, setIsLit] = useState(false);
  const [pulse, setPulse] = useState(false);
  const doorW = DOOR_WIDTHS[index % DOOR_WIDTHS.length];
  const doorH = doorW * 2.1;

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.65) {
        setIsLit(true); setPulse(true);
        setTimeout(() => setPulse(false), 1200);
        setTimeout(() => setIsLit(false), 3000 + Math.random() * 2000);
      }
    }, 1500 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  const offsetX = ((index * 137.5) % 1) * (window.innerWidth - doorW - 32) + 16;

  return (
    <div onClick={() => isLit && onEnter(theme)} style={{ position: "absolute", left: offsetX, top: baseY, width: doorW, height: doorH, cursor: isLit ? "pointer" : "default" }}>
      <div style={{ position: "absolute", inset: 0, border: `2px solid ${isLit ? theme.color : "rgba(255,255,255,0.08)"}`, borderRadius: "50% 50% 0 0 / 20% 20% 0 0", transition: "border-color 0.6s ease, box-shadow 0.6s ease", boxShadow: isLit ? `0 0 20px ${theme.color}60, inset 0 0 30px ${theme.color}15` : "none" }} />
      <div style={{ position: "absolute", inset: 4, background: isLit ? `radial-gradient(ellipse at 50% 80%, ${theme.color}20, transparent 70%)` : "rgba(0,0,0,0.3)", borderRadius: "46% 46% 0 0 / 18% 18% 0 0", transition: "background 0.6s ease" }} />
      <div style={{ position: "absolute", top: "35%", left: "50%", transform: "translate(-50%, -50%)", fontSize: doorW * 0.28, color: isLit ? theme.color : "rgba(255,255,255,0.08)", transition: "color 0.6s ease", fontFamily: "serif", animation: pulse ? "doorPulse 1.2s ease" : "none" }}>{theme.glyph}</div>
      <div style={{ position: "absolute", bottom: -28, left: "50%", transform: "translateX(-50%)", fontSize: 10, letterSpacing: "0.25em", color: isLit ? theme.color : "rgba(255,255,255,0.2)", whiteSpace: "nowrap", transition: "color 0.6s ease", fontFamily: "'Libre Baskerville', serif" }}>{theme.zh}</div>
      <div style={{ position: "absolute", bottom: 0, left: -8, right: -8, height: 1, background: isLit ? `linear-gradient(90deg, transparent, ${theme.color}80, transparent)` : "rgba(255,255,255,0.05)", transition: "background 0.6s ease" }} />
    </div>
  );
}

// ── Main Museum ─────────────────────────────────────────────────────────────
export default function Museum() {
  const [activeRoom, setActiveRoom] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [entered, setEntered] = useState(false);
  const [possibilityUnlocked, setPossibilityUnlocked] = useState(() => {
    try { return !!localStorage.getItem("museum-candle-lit"); } catch { return false; }
  });
  const containerRef = useRef(null);

  // ── Visit tracking (fire once on mount) ───────────────────────────────────
  useEffect(() => {
    fetch("/api/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page: "/" }),
    }).catch(() => {});
  }, []);

  const TOTAL_HEIGHT = 7400;
  const doorPositions = THEMES.map((_, i) => 280 + i * 680 + (i % 2) * 100);
  const darkDoorPositions = [580, 2080, 4600];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = () => setScrollY(el.scrollTop);
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  const [particles] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      size: 40 + Math.random() * 120, speed: 0.3 + Math.random() * 0.5,
      opacity: 0.02 + Math.random() * 0.04,
    }))
  );

  if (!entered) {
    return (
      <div style={{ width: "100vw", height: "100vh", background: "#07070f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond', 'Noto Serif SC', serif", overflow: "hidden", position: "relative" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Libre+Baskerville:ital@0;1&family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@300;400&display=swap');
          @keyframes doorPulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
          @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
          @keyframes fogDrift { 0%{transform:translateX(0)} 100%{transform:translateX(30px)} }
        `}</style>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 40%, #1a0a2e 0%, #07070f 70%)" }} />
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{ position: "absolute", top: 0, left: `${15 + i * 18}%`, width: 1, height: "60%", background: `linear-gradient(180deg, rgba(180,120,255,${0.03 + i * 0.01}), transparent)`, transform: `rotate(${-8 + i * 4}deg)`, transformOrigin: "top center" }} />
        ))}
        <div style={{ position: "relative", textAlign: "center", animation: "fadeUp 1.2s ease both" }}>
          <div style={{ fontSize: 10, letterSpacing: "0.5em", color: "rgba(200,162,255,0.5)", marginBottom: 20, fontFamily: "'Libre Baskerville', serif" }}>A PERSONAL EXHIBITION</div>
          <div style={{ fontSize: 52, fontWeight: 300, color: "#fff", lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 8 }}>数字展馆</div>
          <div style={{ fontSize: 13, letterSpacing: "0.3em", color: "rgba(255,255,255,0.25)", marginBottom: 48 }}>DIGITAL MUSEUM</div>
          <div style={{ width: 40, height: 1, background: "rgba(200,162,255,0.4)", margin: "0 auto 48px" }} />
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginBottom: 8, fontStyle: "italic", lineHeight: 1.7 }}>
            九座展厅，九种存在的切面<br />
            <span style={{ fontSize: 12, opacity: 0.6 }}>滚动廊道，等待发光的门</span>
          </div>
          <div style={{ marginTop: 52, animation: "fadeUp 1.2s ease 0.4s both", opacity: 0 }}>
            <button onClick={() => setEntered(true)} style={{ background: "none", border: "1px solid rgba(200,162,255,0.35)", color: "rgba(200,162,255,0.85)", padding: "14px 40px", fontSize: 11, letterSpacing: "0.3em", cursor: "pointer", borderRadius: 2, fontFamily: "'Libre Baskerville', serif", transition: "all 0.3s ease" }}
              onMouseEnter={e => { e.target.style.background = "rgba(200,162,255,0.08)"; e.target.style.borderColor = "rgba(200,162,255,0.6)"; }}
              onMouseLeave={e => { e.target.style.background = "none"; e.target.style.borderColor = "rgba(200,162,255,0.35)"; }}>
              进入展馆
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", background: "#07070f", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Libre+Baskerville:ital@0;1&family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@300;400&display=swap');
        @keyframes doorPulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fogDrift { 0%{transform:translateX(0) translateY(0)} 50%{transform:translateX(15px) translateY(-8px)} 100%{transform:translateX(0) translateY(0)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { display: none; }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.25); }
        html, body { overflow-x: hidden; max-width: 100vw; touch-action: pan-y; }
      `}</style>

      <div ref={containerRef} style={{ position: "absolute", inset: 0, overflowY: "scroll", overflowX: "hidden", scrollbarWidth: "none" }}>
        <div style={{ height: TOTAL_HEIGHT, position: "relative", background: "linear-gradient(180deg, #07070f 0%, #0c0820 8%, #080818 20%, #0a0a18 40%, #080814 60%, #060610 100%)" }}>

          {/* Ceiling lines */}
          {[...Array(7)].map((_, i) => (
            <div key={i} style={{ position: "fixed", top: 0, left: `${50 + (i - 3) * 14}%`, width: 1, height: "100vh", background: `linear-gradient(180deg, rgba(255,255,255,${0.04 - i * 0.004}), transparent 60%)`, transformOrigin: "top center", transform: "perspective(400px) rotateX(5deg)", pointerEvents: "none" }} />
          ))}
          {/* Floor lines */}
          {[...Array(5)].map((_, i) => (
            <div key={i} style={{ position: "fixed", bottom: 0, left: `${50 + (i - 2) * 16}%`, width: 1, height: "40vh", background: "linear-gradient(0deg, rgba(255,255,255,0.03), transparent)", pointerEvents: "none" }} />
          ))}
          {/* Ambient glow */}
          <div style={{ position: "fixed", top: "40%", left: "50%", transform: "translate(-50%, -50%)", width: "60vw", height: "60vh", background: "radial-gradient(ellipse, rgba(100,60,180,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

          {/* Fog particles */}
          {particles.map(p => (
            <div key={p.id} style={{ position: "absolute", left: `${p.x}%`, top: `${p.y * (TOTAL_HEIGHT / 100)}px`, width: p.size, height: p.size, borderRadius: "50%", background: "radial-gradient(circle, rgba(150,100,255,0.08), transparent 70%)", opacity: p.opacity, animation: `fogDrift ${6 + p.speed * 4}s ease-in-out infinite`, animationDelay: `${p.id * 0.7}s`, pointerEvents: "none" }} />
          ))}

          {/* Wall marks */}
          {[...Array(34)].map((_, i) => (
            <div key={i} style={{ position: "absolute", left: i % 2 === 0 ? 12 : "auto", right: i % 2 !== 0 ? 12 : "auto", top: 120 + i * 210, width: 1, height: 40, background: "rgba(255,255,255,0.04)" }} />
          ))}

          {/* Scroll hint */}
          <div style={{ position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)", textAlign: "center", pointerEvents: "none", opacity: scrollY < 80 ? 1 : 0, transition: "opacity 0.5s ease" }}>
            <div style={{ fontSize: 10, letterSpacing: "0.3em", color: "rgba(255,255,255,0.25)", fontFamily: "'Libre Baskerville', serif" }}>向下滚动，等待发光</div>
            <div style={{ marginTop: 8, width: 1, height: 24, background: "linear-gradient(180deg, rgba(255,255,255,0.2), transparent)", margin: "8px auto 0", animation: "fadeUp 1.5s ease infinite" }} />
          </div>

          {/* Title */}
          <div style={{ position: "relative", textAlign: "center", paddingTop: 60, paddingBottom: 40, fontFamily: "'Cormorant Garamond', 'Noto Serif SC', serif" }}>
            <div style={{ fontSize: 10, letterSpacing: "0.5em", color: "rgba(200,162,255,0.4)", marginBottom: 12, fontFamily: "'Libre Baskerville', serif" }}>DIGITAL MUSEUM · 数字展馆</div>
            <div style={{ fontSize: 28, fontWeight: 300, color: "rgba(255,255,255,0.8)", letterSpacing: "0.05em" }}>无尽连廊</div>
          </div>

          {/* Regular lit doors */}
          {THEMES.map((theme, i) => (
            <FloatingDoor key={theme.id} theme={theme} baseY={doorPositions[i]} index={i} onEnter={t => setActiveRoom(t)} />
          ))}

          {/* Dark decorative doors */}
          {darkDoorPositions.map((baseY, i) => <DarkDoor key={`dark-${i}`} index={i} baseY={baseY} />)}

          {/* Birthday cake */}
          <BirthdayCake onCandleLit={() => setPossibilityUnlocked(true)} />

          {/* Possibility door — only below cake, only lights after wish */}
          <PossibilityDoor unlocked={possibilityUnlocked} onEnter={t => setActiveRoom(t)} />

          {/* End of corridor */}
          <div style={{ position: "absolute", bottom: 80, left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
            <div style={{ width: 40, height: 1, background: "rgba(255,255,255,0.08)", margin: "0 auto 16px" }} />
            <div style={{ fontSize: 10, letterSpacing: "0.3em", color: "rgba(255,255,255,0.12)", fontFamily: "'Libre Baskerville', serif" }}>FIN</div>
            <div style={{ marginTop: 20, fontSize: 9, letterSpacing: "0.2em", color: "rgba(255,255,255,0.1)", fontFamily: "'Libre Baskerville', serif" }}>
              © 醒舆梦境工作室
            </div>
          </div>
        </div>
      </div>

      {activeRoom && <GalleryRoom theme={activeRoom} onClose={() => setActiveRoom(null)} />}
    </div>
  );
}
