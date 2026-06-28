import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Wifi, BarChart3 } from "lucide-react";

const DEMO_MESSAGES = [
  {
    id: 1,
    sender: "customer",
    text: "Hi, I want to join your gym.",
    time: "10:01 AM",
    lines: [],
  },
  {
    id: 2,
    sender: "ai",
    text: "",
    time: "10:01 AM",
    lines: [
      "Welcome to FitZone Gym! 💪",
      "",
      "Here are our membership plans:",
      "",
      "🟢 Monthly — ₹1,500",
      "🟢 Quarterly — ₹4,000",
      "🟢 Annual — ₹12,000",
      "",
      "Would you like to book a free trial?",
    ],
  },
  {
    id: 3,
    sender: "customer",
    text: "Yes please!",
    time: "10:02 AM",
    lines: [],
  },
  {
    id: 4,
    sender: "ai",
    text: "",
    time: "10:02 AM",
    lines: [
      "Great! Choose your preferred time: 🗓️",
      "",
      "✅ 6:00 AM – 7:00 AM",
      "✅ 5:00 PM – 7:00 PM",
      "✅ 7:00 PM – 9:00 PM",
    ],
  },
  {
    id: 5,
    sender: "customer",
    text: "7 PM works for me!",
    time: "10:03 AM",
    lines: [],
  },
  {
    id: 6,
    sender: "ai",
    text: "",
    time: "10:03 AM",
    lines: [
      "Perfect! Your trial is confirmed 🎉",
      "",
      "📅 Date: Tomorrow",
      "⏰ Time: 7:00 PM",
      "📍 FitZone Gym, Sector 12",
      "",
      "Please bring:",
      "👟 Sports shoes",
      "🧴 Water bottle",
      "",
      "See you tomorrow! 💪",
    ],
  },
];

const TypingIndicator = () => (
  <motion.div
    initial={{ opacity: 0, y: 10, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.25 }}
    className="flex items-end gap-2"
  >
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0 shadow-md">
      AI
    </div>
    <div
      className="px-4 py-3 rounded-2xl flex items-center gap-1.5"
      style={{
        background: "#1F2C34",
        borderRadius: "18px 18px 18px 4px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
      }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="block w-2 h-2 rounded-full bg-white/50"
          style={{
            animation: `typingBounce 1.2s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  </motion.div>
);

export default function Demo() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showTyping, setShowTyping] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (visibleCount >= DEMO_MESSAGES.length) {
      setDone(true);
      return;
    }

    const msg = DEMO_MESSAGES[visibleCount];
    const isAI = msg.sender === "ai";

    if (isAI) {
      setShowTyping(true);
      const t = setTimeout(() => {
        setShowTyping(false);
        setVisibleCount((c) => c + 1);
      }, 2200);
      return () => clearTimeout(t);
    } else {
      const delay = visibleCount === 0 ? 800 : 1100;
      const t = setTimeout(() => setVisibleCount((c) => c + 1), delay);
      return () => clearTimeout(t);
    }
  }, [visibleCount]);

  const restart = () => {
    setVisibleCount(0);
    setShowTyping(false);
    setDone(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background: "radial-gradient(ellipse 80% 80% at 50% 50%, #0d1f13 0%, #0B0B0B 70%)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Inter', sans-serif; }

        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-5px); opacity: 1; }
        }

        @keyframes floatPhone {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .phone-float {
          animation: floatPhone 5s ease-in-out infinite;
        }

        .chat-scroll::-webkit-scrollbar { width: 0px; }
      `}</style>

      {/* Background ambient glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(34,197,94,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Phone wrapper */}
      <div className="phone-float relative">
        {/* Outer glow ring */}
        <div
          className="absolute -inset-6 rounded-[56px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(34,197,94,0.12) 0%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />

        {/* Phone shell */}
        <div
          style={{
            width: "360px",
            borderRadius: "48px",
            background: "linear-gradient(160deg, #2e2e2e, #1a1a1a)",
            border: "2px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 60px 120px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 60px rgba(34,197,94,0.08)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Dynamic Island */}
          <div className="flex justify-center pt-3 pb-0">
            <div
              style={{
                width: "110px",
                height: "30px",
                background: "#000",
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#1a1a1a" }} />
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#111", border: "1px solid #333" }} />
            </div>
          </div>

          {/* Status bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "4px 20px 2px",
              fontSize: "11px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.85)",
            }}
          >
            <span>9:41</span>
            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <Wifi style={{ width: 13, height: 13 }} />
              <BarChart3 style={{ width: 13, height: 13 }} />
              <span>100%</span>
            </div>
          </div>

          {/* WhatsApp Header */}
          <div
            style={{
              background: "#1F2C34",
              padding: "10px 16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderBottom: "1px solid rgba(255,255,255,0.04)",
            }}
          >
            {/* Back arrow */}
            <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
              <path d="M8.5 1.5L1.5 8L8.5 14.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
            </svg>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #22C55E, #16a34a)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: 800,
                fontSize: "13px",
                boxShadow: "0 2px 8px rgba(34,197,94,0.4)",
                flexShrink: 0,
              }}
            >
              FZ
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: "white", fontWeight: 700, fontSize: "14px", lineHeight: 1.2 }}>
                FitZone Gym
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "2px" }}>
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#22C55E",
                    display: "inline-block",
                    animation: "typingBounce 2s ease-in-out infinite",
                  }}
                />
                <span style={{ color: "#22C55E", fontSize: "11px", fontWeight: 500 }}>
                  GymFlow AI • online
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "14px", color: "rgba(255,255,255,0.5)" }}>
              <Phone style={{ width: 18, height: 18 }} />
            </div>
          </div>

          {/* Chat messages area */}
          <div
            className="chat-scroll"
            style={{
              background: "#0B141A",
              minHeight: "460px",
              maxHeight: "460px",
              overflowY: "auto",
              padding: "14px 12px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {/* Date chip */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "4px" }}>
              <span
                style={{
                  fontSize: "10px",
                  color: "rgba(255,255,255,0.35)",
                  background: "rgba(255,255,255,0.06)",
                  padding: "3px 12px",
                  borderRadius: "20px",
                  fontWeight: 500,
                }}
              >
                TODAY
              </span>
            </div>

            {DEMO_MESSAGES.slice(0, visibleCount).map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
                style={{
                  display: "flex",
                  justifyContent: msg.sender === "customer" ? "flex-end" : "flex-start",
                  alignItems: "flex-end",
                  gap: "8px",
                }}
              >
                {/* AI avatar */}
                {msg.sender === "ai" && (
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #22C55E, #16a34a)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: "8px",
                      fontWeight: 800,
                      flexShrink: 0,
                      boxShadow: "0 2px 6px rgba(34,197,94,0.35)",
                    }}
                  >
                    AI
                  </div>
                )}

                {/* Bubble */}
                <div
                  style={{
                    maxWidth: "220px",
                    padding: "9px 13px",
                    borderRadius:
                      msg.sender === "customer"
                        ? "16px 16px 3px 16px"
                        : "16px 16px 16px 3px",
                    background: msg.sender === "customer" ? "#005C4B" : "#1F2C34",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
                    fontSize: "11.5px",
                    lineHeight: "1.55",
                  }}
                >
                  {msg.lines && msg.lines.length > 0
                    ? msg.lines.map((line, i) =>
                        line === "" ? (
                          <div key={i} style={{ height: "5px" }} />
                        ) : (
                          <p
                            key={i}
                            style={{
                              color: "rgba(255,255,255,0.92)",
                              margin: 0,
                              padding: 0,
                            }}
                          >
                            {line}
                          </p>
                        )
                      )
                    : (
                      <p style={{ color: "rgba(255,255,255,0.92)", margin: 0 }}>
                        {msg.text}
                      </p>
                    )}

                  {/* Timestamp + ticks */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: msg.sender === "customer" ? "flex-end" : "flex-start",
                      gap: "4px",
                      marginTop: "5px",
                    }}
                  >
                    <span style={{ color: "rgba(255,255,255,0.28)", fontSize: "9px" }}>
                      {msg.time}
                    </span>
                    {msg.sender === "customer" && (
                      <svg viewBox="0 0 16 11" style={{ width: "14px", height: "10px", fill: "#53BDEB" }}>
                        <path d="M11.071.653a.75.75 0 0 1 1.238.848L7.284 9.548a.75.75 0 0 1-1.176.087L3.26 6.619a.75.75 0 1 1 1.147-.966l2.103 2.498L11.071.653Z" />
                        <path d="M14.071.653a.75.75 0 0 1 1.238.848l-5.025 8.047a.75.75 0 0 1-1.176.087L7.26 7.619a.75.75 0 1 1 1.147-.966l2.103 2.498L14.071.653Z" />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Customer avatar */}
                {msg.sender === "customer" && (
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: "8px",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    You
                  </div>
                )}
              </motion.div>
            ))}

            {/* Typing indicator */}
            <AnimatePresence>
              {showTyping && <TypingIndicator />}
            </AnimatePresence>

            {/* Restart button */}
            <AnimatePresence>
              {done && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  style={{ display: "flex", justifyContent: "center", marginTop: "8px" }}
                >
                  <button
                    onClick={restart}
                    style={{
                      background: "rgba(34,197,94,0.15)",
                      border: "1px solid rgba(34,197,94,0.3)",
                      color: "#22C55E",
                      borderRadius: "20px",
                      padding: "6px 16px",
                      fontSize: "10px",
                      fontWeight: 600,
                      cursor: "pointer",
                      letterSpacing: "0.05em",
                    }}
                  >
                    ↺ Replay
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input bar */}
          <div
            style={{
              background: "#1F2C34",
              padding: "10px 12px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderTop: "1px solid rgba(255,255,255,0.04)",
            }}
          >
            {/* Emoji icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
              <path d="M8.5 14.5s1 2 3.5 2 3.5-2 3.5-2" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="9" cy="10" r="1" fill="rgba(255,255,255,0.3)"/>
              <circle cx="15" cy="10" r="1" fill="rgba(255,255,255,0.3)"/>
            </svg>

            <div
              style={{
                flex: 1,
                background: "#2A3942",
                borderRadius: "24px",
                padding: "9px 16px",
                fontSize: "12px",
                color: "rgba(255,255,255,0.25)",
                fontWeight: 400,
              }}
            >
              Type a message
            </div>

            {/* Mic / Send icon */}
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #22C55E, #16a34a)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: "0 4px 12px rgba(34,197,94,0.4)",
              }}
            >
              <svg viewBox="0 0 24 24" style={{ width: "16px", height: "16px", fill: "white" }}>
                <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </div>
          </div>

          {/* Home indicator */}
          <div
            style={{
              background: "#1F2C34",
              display: "flex",
              justifyContent: "center",
              padding: "8px 0 10px",
            }}
          >
            <div
              style={{
                width: "100px",
                height: "4px",
                background: "rgba(255,255,255,0.2)",
                borderRadius: "2px",
              }}
            />
          </div>
        </div>

        {/* Label below phone */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{
            textAlign: "center",
            marginTop: "28px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.2)",
              borderRadius: "30px",
              padding: "8px 20px",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#22C55E",
                display: "inline-block",
                animation: "typingBounce 1.5s ease-in-out infinite",
              }}
            />
            <span
              style={{
                color: "#22C55E",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.05em",
              }}
            >
              GymFlow AI • Live Demo
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
