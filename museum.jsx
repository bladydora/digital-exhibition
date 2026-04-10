import { useState, useEffect, useRef, useCallback } from "react";

const THEMES = [
  {
    id: "imagination",
    zh: "想象力",
    en: "IMAGINATION",
    glyph: "◈",
    color: "#C8A2FF",
    accent: "#E8D5FF",
    desc: "那些让我停住脚步的画面",
    content: [
      { type: "quote", text: "想象力是唯一不需要护照的旅行。" },
      { type: "image-placeholder", label: "收藏图 #1", hint: "一张让你停下来三秒的图" },
      { type: "image-placeholder", label: "收藏图 #2", hint: "某种颜色让你感到自由" },
      { type: "quote", text: "最好的创意不是被想出来的，是被发现的。" },
      { type: "image-placeholder", label: "收藏图 #3", hint: "形状比内容更先打动你" },
    ],
  },
  {
    id: "love",
    zh: "爱",
    en: "LOVE",
    glyph: "◉",
    color: "#FFB3C1",
    accent: "#FFD6DE",
    desc: "那些让我确信被爱着的瞬间",
    content: [
      { type: "memory", text: "有人在你没开口之前就替你关掉了风扇。" },
      { type: "memory", text: "孩子把手放进你掌心，重量刚好。" },
      { type: "memory", text: "消息发出去很久，对方说「我在想这个问题」。" },
      { type: "quote", text: "被看见，是最轻的被爱方式。" },
      { type: "memory", text: "[ 这里留给你自己填入那个瞬间 ]" },
    ],
  },
  {
    id: "dream",
    zh: "梦想",
    en: "DREAMS",
    glyph: "◎",
    color: "#A3D9B1",
    accent: "#C8EDD3",
    desc: "我还想在这一生里做的事",
    content: [
      { type: "wish", text: "在风洞里听懂风的语言，然后离开它。" },
      { type: "wish", text: "写一本关于AI与人类意识的书，用中文。" },
      { type: "wish", text: "带孩子看一次真正的星空——没有光污染的那种。" },
      { type: "wish", text: "做一个产品，让一百个陌生人的生活变轻一点。" },
      { type: "wish", text: "有一天不再需要证明自己的价值。" },
    ],
  },
  {
    id: "time",
    zh: "时间",
    en: "TIME",
    glyph: "◷",
    color: "#F4C97A",
    accent: "#FAE4AE",
    desc: "横切面上，时间是奇怪的东西",
    content: [
      { type: "thought", text: "此刻，地球上有八十亿人同时活着。其中绝大多数，你永远不会遇见。" },
      { type: "thought", text: "一百年前出生的人，死时看见了飞机。你出生时，没有人知道互联网是什么。" },
      { type: "thought", text: "你现在的年纪，正好是你父母曾经拥有过的年纪。" },
      { type: "thought", text: "所有「以后再说」的事，都消耗着等待它们的时间。" },
      { type: "thought", text: "你五岁时的某一天，现在回忆不起来了。但它发生过。" },
    ],
  },
  {
    id: "fear",
    zh: "恐惧",
    en: "FEAR",
    glyph: "◌",
    color: "#9BB8D4",
    accent: "#C2D9EC",
    desc: "那些我愿意正视的黑暗",
    content: [
      { type: "shadow", text: "害怕有一天，我的努力仍然不够。" },
      { type: "shadow", text: "害怕被需要，却不是被真正看见。" },
      { type: "shadow", text: "害怕时间过去了，而我只是应付了它。" },
      { type: "shadow", text: "害怕孩子长大后记得的不是最好的那个我。" },
      { type: "shadow", text: "但站在这里展出它们，已经是一种勇气。" },
    ],
  },
  {
    id: "fragments",
    zh: "碎片",
    en: "FRAGMENTS",
    glyph: "◇",
    color: "#E8C4A0",
    accent: "#F5DFC5",
    desc: "无法归类，但无法丢弃",
    content: [
      { type: "fragment", text: "某首歌第三十七秒开始的那段。" },
      { type: "fragment", text: "一个陌生人在电梯里看你的眼神——是认出了什么。" },
      { type: "fragment", text: "梦里一直存在但醒来就消失的那栋房子。" },
      { type: "fragment", text: "有些对话结束时，你知道什么东西改变了。" },
      { type: "fragment", text: "[ 最近让你说不清楚的那件事 ]" },
    ],
  },
];

const DOOR_WIDTHS = [160, 140, 180, 150, 170, 145, 165];

function GalleryRoom({ theme, onClose }) {
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 500);
  };

  const typeIcon = {
    quote: "「」",
    memory: "♡",
    wish: "◈",
    thought: "∞",
    shadow: "◌",
    fragment: "◇",
    "image-placeholder": "⊡",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: `radial-gradient(ellipse at 30% 20%, ${theme.color}18 0%, #080810 60%)`,
        display: "flex",
        flexDirection: "column",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s ease",
        overflowY: "auto",
        fontFamily: "'Cormorant Garamond', 'Noto Serif SC', serif",
      }}
    >
      {/* Header */}
      <div style={{
        padding: "32px 24px 0",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        flexShrink: 0,
      }}>
        <div>
          <div style={{
            fontSize: 11,
            letterSpacing: "0.3em",
            color: theme.color,
            opacity: 0.7,
            marginBottom: 6,
            fontFamily: "'Libre Baskerville', serif",
          }}>
            GALLERY {String(THEMES.findIndex(t => t.id === theme.id) + 1).padStart(2, "0")}
          </div>
          <div style={{
            fontSize: 44,
            fontWeight: 300,
            color: "#fff",
            lineHeight: 1,
            letterSpacing: "-0.02em",
          }}>{theme.zh}</div>
          <div style={{
            fontSize: 12,
            letterSpacing: "0.25em",
            color: theme.color,
            marginTop: 6,
            opacity: 0.8,
          }}>{theme.en}</div>
          <div style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.45)",
            marginTop: 12,
            fontStyle: "italic",
            lineHeight: 1.6,
          }}>{theme.desc}</div>
        </div>
        <button
          onClick={handleClose}
          style={{
            background: "none",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "rgba(255,255,255,0.5)",
            width: 40,
            height: 40,
            borderRadius: "50%",
            cursor: "pointer",
            fontSize: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: 4,
          }}
        >×</button>
      </div>

      {/* Divider */}
      <div style={{
        margin: "24px 24px 0",
        height: 1,
        background: `linear-gradient(90deg, ${theme.color}60, transparent)`,
        flexShrink: 0,
      }} />

      {/* Content cards */}
      <div style={{
        padding: "28px 20px 60px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}>
        {theme.content.map((item, i) => (
          <div
            key={i}
            onClick={() => setActiveIdx(activeIdx === i ? null : i)}
            style={{
              background: activeIdx === i
                ? `linear-gradient(135deg, ${theme.color}22, ${theme.color}0a)`
                : "rgba(255,255,255,0.03)",
              border: `1px solid ${activeIdx === i ? theme.color + "50" : "rgba(255,255,255,0.06)"}`,
              borderRadius: 12,
              padding: "20px 20px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              transform: `translateX(${visible ? 0 : -20}px)`,
              opacity: visible ? 1 : 0,
              transitionDelay: `${0.1 + i * 0.08}s`,
            }}
          >
            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
            }}>
              <span style={{
                color: theme.color,
                fontSize: 16,
                opacity: 0.7,
                flexShrink: 0,
                marginTop: 2,
              }}>{typeIcon[item.type] || "·"}</span>
              <div style={{ flex: 1 }}>
                {item.type === "image-placeholder" ? (
                  <div>
                    <div style={{
                      fontSize: 11,
                      letterSpacing: "0.2em",
                      color: theme.color,
                      opacity: 0.6,
                      marginBottom: 8,
                    }}>{item.label}</div>
                    <div style={{
                      border: `1px dashed ${theme.color}40`,
                      borderRadius: 8,
                      height: 100,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "rgba(255,255,255,0.2)",
                      fontSize: 12,
                      fontStyle: "italic",
                    }}>{item.hint}</div>
                  </div>
                ) : (
                  <p style={{
                    margin: 0,
                    fontSize: 16,
                    lineHeight: 1.75,
                    color: "rgba(255,255,255,0.82)",
                    fontWeight: 300,
                    letterSpacing: "0.02em",
                  }}>{item.text}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Accent glyph background */}
      <div style={{
        position: "fixed",
        right: -20,
        bottom: 40,
        fontSize: 180,
        color: theme.color,
        opacity: 0.03,
        pointerEvents: "none",
        fontFamily: "serif",
        lineHeight: 1,
      }}>{theme.glyph}</div>
    </div>
  );
}

function FloatingDoor({ theme, scrollY, baseY, index, onEnter }) {
  const [isLit, setIsLit] = useState(false);
  const [pulse, setPulse] = useState(false);
  const doorRef = useRef(null);

  const doorW = DOOR_WIDTHS[index % DOOR_WIDTHS.length];
  const doorH = doorW * 2.1;

  useEffect(() => {
    const interval = setInterval(() => {
      const chance = Math.random();
      if (chance > 0.65) {
        setIsLit(true);
        setPulse(true);
        setTimeout(() => setPulse(false), 1200);
        setTimeout(() => setIsLit(false), 3000 + Math.random() * 2000);
      }
    }, 1500 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  const offsetX = ((index * 137.5) % 1) * (window.innerWidth - doorW - 32) + 16;

  return (
    <div
      ref={doorRef}
      onClick={() => isLit && onEnter(theme)}
      style={{
        position: "absolute",
        left: offsetX,
        top: baseY,
        width: doorW,
        height: doorH,
        cursor: isLit ? "pointer" : "default",
        transition: "transform 0.3s ease",
      }}
    >
      {/* Door frame */}
      <div style={{
        position: "absolute",
        inset: 0,
        border: `2px solid ${isLit ? theme.color : "rgba(255,255,255,0.08)"}`,
        borderRadius: "50% 50% 0 0 / 20% 20% 0 0",
        transition: "border-color 0.6s ease, box-shadow 0.6s ease",
        boxShadow: isLit
          ? `0 0 20px ${theme.color}60, inset 0 0 30px ${theme.color}15`
          : "none",
      }} />

      {/* Door panel fill */}
      <div style={{
        position: "absolute",
        inset: 4,
        background: isLit
          ? `radial-gradient(ellipse at 50% 80%, ${theme.color}20, transparent 70%)`
          : "rgba(0,0,0,0.3)",
        borderRadius: "46% 46% 0 0 / 18% 18% 0 0",
        transition: "background 0.6s ease",
      }} />

      {/* Glyph */}
      <div style={{
        position: "absolute",
        top: "35%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        fontSize: doorW * 0.28,
        color: isLit ? theme.color : "rgba(255,255,255,0.08)",
        transition: "color 0.6s ease, opacity 0.6s ease",
        opacity: isLit ? 1 : 0.4,
        fontFamily: "serif",
        animation: pulse ? "doorPulse 1.2s ease" : "none",
      }}>{theme.glyph}</div>

      {/* Label */}
      <div style={{
        position: "absolute",
        bottom: -28,
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: 10,
        letterSpacing: "0.25em",
        color: isLit ? theme.color : "rgba(255,255,255,0.2)",
        whiteSpace: "nowrap",
        transition: "color 0.6s ease",
        fontFamily: "'Libre Baskerville', serif",
      }}>{theme.zh}</div>

      {/* Threshold line */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: -8,
        right: -8,
        height: 1,
        background: isLit
          ? `linear-gradient(90deg, transparent, ${theme.color}80, transparent)`
          : "rgba(255,255,255,0.05)",
        transition: "background 0.6s ease",
      }} />
    </div>
  );
}

export default function Museum() {
  const [activeRoom, setActiveRoom] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [entered, setEntered] = useState(false);
  const containerRef = useRef(null);

  const TOTAL_HEIGHT = 4200;
  const doorPositions = THEMES.map((_, i) => 180 + i * 580 + (i % 2) * 80);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = () => setScrollY(el.scrollTop);
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  // Fog particles
  const [particles] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 40 + Math.random() * 120,
      speed: 0.3 + Math.random() * 0.5,
      opacity: 0.02 + Math.random() * 0.04,
    }))
  );

  if (!entered) {
    return (
      <div style={{
        width: "100vw",
        height: "100vh",
        background: "#07070f",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Cormorant Garamond', 'Noto Serif SC', serif",
        overflow: "hidden",
        position: "relative",
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Libre+Baskerville:ital@0;1&family=Noto+Serif+SC:wght@300;400&display=swap');
          @keyframes doorPulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
          @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
          @keyframes shimmer { 0%,100%{opacity:0.5} 50%{opacity:1} }
          @keyframes fogDrift { 0%{transform:translateX(0)} 100%{transform:translateX(30px)} }
        `}</style>
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 40%, #1a0a2e 0%, #07070f 70%)",
        }} />

        {/* Light rays */}
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            top: 0,
            left: `${15 + i * 18}%`,
            width: 1,
            height: "60%",
            background: `linear-gradient(180deg, rgba(180,120,255,${0.03 + i * 0.01}), transparent)`,
            transform: `rotate(${-8 + i * 4}deg)`,
            transformOrigin: "top center",
          }} />
        ))}

        <div style={{
          position: "relative",
          textAlign: "center",
          animation: "fadeUp 1.2s ease both",
        }}>
          <div style={{
            fontSize: 10,
            letterSpacing: "0.5em",
            color: "rgba(200,162,255,0.5)",
            marginBottom: 20,
            fontFamily: "'Libre Baskerville', serif",
          }}>A PERSONAL EXHIBITION</div>

          <div style={{
            fontSize: 52,
            fontWeight: 300,
            color: "#fff",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}>数字展馆</div>

          <div style={{
            fontSize: 13,
            letterSpacing: "0.3em",
            color: "rgba(255,255,255,0.25)",
            marginBottom: 48,
          }}>DIGITAL MUSEUM</div>

          <div style={{
            width: 40,
            height: 1,
            background: "rgba(200,162,255,0.4)",
            margin: "0 auto 48px",
          }} />

          <div style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.4)",
            marginBottom: 8,
            fontStyle: "italic",
            lineHeight: 1.7,
          }}>
            六座展厅，六种存在的切面<br/>
            <span style={{ fontSize: 12, opacity: 0.6 }}>滚动廊道，等待发光的门</span>
          </div>

          <div style={{ marginTop: 52, animation: "fadeUp 1.2s ease 0.4s both", opacity: 0 }}>
            <button
              onClick={() => setEntered(true)}
              style={{
                background: "none",
                border: "1px solid rgba(200,162,255,0.35)",
                color: "rgba(200,162,255,0.85)",
                padding: "14px 40px",
                fontSize: 11,
                letterSpacing: "0.3em",
                cursor: "pointer",
                borderRadius: 2,
                fontFamily: "'Libre Baskerville', serif",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={e => {
                e.target.style.background = "rgba(200,162,255,0.08)";
                e.target.style.borderColor = "rgba(200,162,255,0.6)";
              }}
              onMouseLeave={e => {
                e.target.style.background = "none";
                e.target.style.borderColor = "rgba(200,162,255,0.35)";
              }}
            >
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
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Libre+Baskerville:ital@0;1&family=Noto+Serif+SC:wght@300;400&display=swap');
        @keyframes doorPulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fogDrift { 0%{transform:translateX(0) translateY(0)} 50%{transform:translateX(15px) translateY(-8px)} 100%{transform:translateX(0) translateY(0)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Scrollable corridor */}
      <div
        ref={containerRef}
        style={{
          position: "absolute",
          inset: 0,
          overflowY: "scroll",
          scrollbarWidth: "none",
        }}
      >
        <div style={{
          height: TOTAL_HEIGHT,
          position: "relative",
          background: `
            linear-gradient(180deg,
              #07070f 0%,
              #0c0820 8%,
              #080818 20%,
              #0a0a18 40%,
              #080814 60%,
              #060610 100%
            )
          `,
        }}>

          {/* Ceiling perspective lines */}
          {[...Array(7)].map((_, i) => (
            <div key={i} style={{
              position: "fixed",
              top: 0,
              left: `${50 + (i - 3) * 14}%`,
              width: 1,
              height: "100vh",
              background: `linear-gradient(180deg, rgba(255,255,255,${0.04 - i * 0.004}), transparent 60%)`,
              transformOrigin: "top center",
              transform: `perspective(400px) rotateX(5deg)`,
              pointerEvents: "none",
            }} />
          ))}

          {/* Floor lines */}
          {[...Array(5)].map((_, i) => (
            <div key={i} style={{
              position: "fixed",
              bottom: 0,
              left: `${50 + (i - 2) * 16}%`,
              width: 1,
              height: "40vh",
              background: `linear-gradient(0deg, rgba(255,255,255,0.03), transparent)`,
              pointerEvents: "none",
            }} />
          ))}

          {/* Ambient glow moving with scroll */}
          <div style={{
            position: "fixed",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "60vw",
            height: "60vh",
            background: "radial-gradient(ellipse, rgba(100,60,180,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          {/* Fog particles */}
          {particles.map(p => (
            <div key={p.id} style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y * (TOTAL_HEIGHT / 100)}px`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(150,100,255,0.08), transparent 70%)",
              opacity: p.opacity,
              animation: `fogDrift ${6 + p.speed * 4}s ease-in-out infinite`,
              animationDelay: `${p.id * 0.7}s`,
              pointerEvents: "none",
            }} />
          ))}

          {/* Corridor wall marks */}
          {[...Array(20)].map((_, i) => (
            <div key={i} style={{
              position: "absolute",
              left: i % 2 === 0 ? 12 : "auto",
              right: i % 2 !== 0 ? 12 : "auto",
              top: 120 + i * 200,
              width: 1,
              height: 40,
              background: "rgba(255,255,255,0.04)",
            }} />
          ))}

          {/* Scroll hint */}
          <div style={{
            position: "fixed",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
            pointerEvents: "none",
            opacity: scrollY < 80 ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}>
            <div style={{
              fontSize: 10,
              letterSpacing: "0.3em",
              color: "rgba(255,255,255,0.25)",
              fontFamily: "'Libre Baskerville', serif",
            }}>向下滚动，等待发光</div>
            <div style={{
              marginTop: 8,
              width: 1,
              height: 24,
              background: "linear-gradient(180deg, rgba(255,255,255,0.2), transparent)",
              margin: "8px auto 0",
              animation: "fadeUp 1.5s ease infinite",
            }} />
          </div>

          {/* Title */}
          <div style={{
            position: "relative",
            textAlign: "center",
            paddingTop: 60,
            paddingBottom: 40,
            fontFamily: "'Cormorant Garamond', 'Noto Serif SC', serif",
          }}>
            <div style={{
              fontSize: 10,
              letterSpacing: "0.5em",
              color: "rgba(200,162,255,0.4)",
              marginBottom: 12,
              fontFamily: "'Libre Baskerville', serif",
            }}>DIGITAL MUSEUM · 数字展馆</div>
            <div style={{
              fontSize: 28,
              fontWeight: 300,
              color: "rgba(255,255,255,0.8)",
              letterSpacing: "0.05em",
            }}>无尽连廊</div>
          </div>

          {/* DOORS */}
          {THEMES.map((theme, i) => (
            <FloatingDoor
              key={theme.id}
              theme={theme}
              scrollY={scrollY}
              baseY={doorPositions[i]}
              index={i}
              onEnter={(t) => setActiveRoom(t)}
            />
          ))}

          {/* End of corridor */}
          <div style={{
            position: "absolute",
            bottom: 80,
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
          }}>
            <div style={{
              width: 40,
              height: 1,
              background: "rgba(255,255,255,0.08)",
              margin: "0 auto 16px",
            }} />
            <div style={{
              fontSize: 10,
              letterSpacing: "0.3em",
              color: "rgba(255,255,255,0.12)",
              fontFamily: "'Libre Baskerville', serif",
            }}>FIN</div>
          </div>
        </div>
      </div>

      {/* Active room overlay */}
      {activeRoom && (
        <GalleryRoom
          theme={activeRoom}
          onClose={() => setActiveRoom(null)}
        />
      )}
    </div>
  );
}
