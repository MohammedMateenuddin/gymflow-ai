import { useState, useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  Clock,
  Users,
  MessageSquare,
  Calendar,
  CreditCard,
  UserCheck,
  Globe,
  HelpCircle,
  MapPin,
  Phone,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Bot,
  Wifi,
  BarChart3,
} from "lucide-react";

// ─── TYPES ───────────────────────────────────────────────────────────────────
interface Message {
  id: number;
  sender: "customer" | "ai";
  text: string;
  time: string;
  lines?: string[];
}

interface FeatureCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Features", "Demo", "FAQ"];

const HERO_MESSAGES: Message[] = [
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
  { id: 3, sender: "customer", text: "Yes", time: "10:02 AM", lines: [] },
  {
    id: 4,
    sender: "ai",
    text: "",
    time: "10:02 AM",
    lines: [
      "Great! Choose your preferred time:",
      "",
      "✅ 6–8 AM",
      "✅ 5–7 PM",
      "✅ 7–9 PM",
    ],
  },
  { id: 5, sender: "customer", text: "7 PM", time: "10:03 AM", lines: [] },
  {
    id: 6,
    sender: "ai",
    text: "",
    time: "10:03 AM",
    lines: [
      "Perfect! 🎉",
      "",
      "Your trial has been booked successfully.",
      "See you tomorrow at 7 PM! 🏋️",
    ],
  },
];

const DEMO_MESSAGES: Message[] = [
  {
    id: 1,
    sender: "customer",
    text: "Hello! What are your gym timings?",
    time: "9:41 AM",
    lines: [],
  },
  {
    id: 2,
    sender: "ai",
    text: "",
    time: "9:41 AM",
    lines: [
      "Hi there! 👋 Welcome to FitZone Gym!",
      "",
      "Our timings are:",
      "🕕 Mon–Sat: 5 AM – 10 PM",
      "🕖 Sunday: 6 AM – 8 PM",
      "",
      "Can I help you with a membership or free trial?",
    ],
  },
  {
    id: 3,
    sender: "customer",
    text: "What's your monthly fee?",
    time: "9:42 AM",
    lines: [],
  },
  {
    id: 4,
    sender: "ai",
    text: "",
    time: "9:42 AM",
    lines: [
      "Here's our pricing breakdown:",
      "",
      "💳 Monthly — ₹1,500/mo",
      "💳 Quarterly — ₹4,000 (save 11%)",
      "💳 Annual — ₹12,000 (save 33%)",
      "",
      "All plans include:",
      "✅ Full gym access",
      "✅ Locker facility",
      "✅ Free fitness assessment",
      "",
      "Want to book a free trial first?",
    ],
  },
  {
    id: 5,
    sender: "customer",
    text: "Yes please! Tomorrow morning works?",
    time: "9:43 AM",
    lines: [],
  },
  {
    id: 6,
    sender: "ai",
    text: "",
    time: "9:43 AM",
    lines: [
      "Awesome! 🙌 Let me check availability...",
      "",
      "Tomorrow's open slots:",
      "✅ 6:00 AM – 7:00 AM",
      "✅ 7:00 AM – 8:00 AM",
      "✅ 8:00 AM – 9:00 AM",
      "",
      "Which slot works for you?",
    ],
  },
  {
    id: 7,
    sender: "customer",
    text: "7 AM please",
    time: "9:44 AM",
    lines: [],
  },
  {
    id: 8,
    sender: "ai",
    text: "",
    time: "9:44 AM",
    lines: [
      "🎉 Trial booked successfully!",
      "",
      "📅 Date: Tomorrow",
      "⏰ Time: 7:00 AM",
      "📍 FitZone Gym, Sector 12",
      "",
      "Please bring:",
      "👟 Sports shoes",
      "🧴 Water bottle",
      "🪪 Valid ID",
      "",
      "See you tomorrow! 💪",
    ],
  },
];

const FEATURES: FeatureCard[] = [
  {
    icon: <Clock className="w-5 h-5" />,
    title: "24/7 Instant Replies",
    description:
      "Never let a lead wait. Respond to WhatsApp enquiries in under 2 seconds, any time of day.",
  },
  {
    icon: <Calendar className="w-5 h-5" />,
    title: "Book Trial Sessions",
    description:
      "Automatically schedule free trials based on your gym's availability — zero manual effort.",
  },
  {
    icon: <CreditCard className="w-5 h-5" />,
    title: "Membership Plans",
    description:
      "Display pricing, answer questions, and guide prospects toward the right plan automatically.",
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Lead Collection",
    description:
      "Capture name, phone, goal, and preferences — enriched lead cards delivered to your CRM.",
  },
  {
    icon: <UserCheck className="w-5 h-5" />,
    title: "Human Handoff",
    description:
      "Detect complex queries and seamlessly transfer to your staff with full conversation context.",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: "Multilingual Support",
    description:
      "Respond fluently in English, Hindi, Tamil, Telugu, and 10+ regional languages.",
  },
  {
    icon: <HelpCircle className="w-5 h-5" />,
    title: "FAQ Automation",
    description:
      "Instantly answer your top 50 FAQs — timings, fees, trainers, facilities — without lifting a finger.",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Google Maps Integration",
    description:
      "Share directions, parking info, and nearby landmarks automatically when asked.",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: "Collect Customer Details",
    description:
      "Gather structured customer data before their first visit. Your staff arrives fully prepared.",
  },
];

const FAQS: FAQItem[] = [
  {
    question: "Does GymFlow AI replace my existing gym software?",
    answer:
      "Not at all. GymFlow AI works alongside your existing tools — whether that's Mindbody, Gymmaster, or a custom system. It acts as the front-end communication layer on WhatsApp, feeding data into your existing workflow.",
  },
  {
    question: "Can it transfer chats to a human staff member?",
    answer:
      "Yes! Our intelligent handoff system detects when a conversation needs a human touch — complaints, complex negotiations, or VIP members — and seamlessly routes the full conversation to your staff with context intact.",
  },
  {
    question: "Can it actually book trial sessions?",
    answer:
      "Absolutely. GymFlow AI can check real-time availability, present time slots to the customer, confirm bookings, and send reminders — all automatically without any staff involvement.",
  },
  {
    question: "Can it answer our specific FAQs?",
    answer:
      "Yes. During onboarding, we train the AI on your gym's specific information — pricing, timings, trainers, equipment, policies, and more. It answers your top FAQs with 99%+ accuracy from day one.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Most gyms go live within 24–48 hours. Our onboarding team handles the WhatsApp Business API connection, AI training, and testing — you just answer a quick questionnaire about your gym.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes! We offer a 14-day free trial with full Professional plan features. No credit card required. Book a demo call and we'll set you up within the hour.",
  },
];

// ─── HELPER COMPONENTS ────────────────────────────────────────────────────────
const GreenDot = () => (
  <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse-green" />
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-green text-green-400 text-xs font-semibold tracking-widest uppercase mb-8"
  >
    <GreenDot />
    {children}
  </motion.div>
);

// ─── WHATSAPP PHONE MOCKUP ────────────────────────────────────────────────────
const PhoneMockup = ({ messages }: { messages: Message[] }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showTyping, setShowTyping] = useState(false);

  useEffect(() => {
    if (visibleCount >= messages.length) return;
    const isAI = messages[visibleCount]?.sender === "ai";
    if (isAI) {
      setShowTyping(true);
      const typingTimer = setTimeout(() => {
        setShowTyping(false);
        setVisibleCount((c) => c + 1);
      }, 1600);
      return () => clearTimeout(typingTimer);
    } else {
      const timer = setTimeout(
        () => setVisibleCount((c) => c + 1),
        visibleCount === 0 ? 600 : 900,
      );
      return () => clearTimeout(timer);
    }
  }, [visibleCount, messages]);

  return (
    <div className="relative animate-float">
      {/* Glow behind phone */}
      <div className="absolute inset-0 -m-8 bg-green-500/10 blur-3xl rounded-full" />

      {/* Phone frame */}
      <div
        className="relative w-[300px] rounded-[44px] overflow-hidden shadow-2xl"
        style={{
          background: "linear-gradient(145deg, #2a2a2a, #1a1a1a)",
          border: "2px solid rgba(255,255,255,0.1)",
          boxShadow:
            "0 50px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        {/* Dynamic Island */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-24 h-7 bg-black rounded-full flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-zinc-800" />
            <div className="w-3 h-3 rounded-full bg-zinc-900 border border-zinc-700" />
          </div>
        </div>

        {/* Status bar */}
        <div className="flex justify-between items-center px-6 py-1 text-[10px] font-semibold text-white/80">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <Wifi className="w-3 h-3" />
            <BarChart3 className="w-3 h-3" />
            <div className="text-[10px]">100%</div>
          </div>
        </div>

        {/* WhatsApp Header */}
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ background: "#1F2C34" }}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
            FZ
          </div>
          <div className="flex-1">
            <p className="text-white text-sm font-semibold leading-none">
              FitZone Gym
            </p>
            <p className="text-green-400 text-[10px] mt-0.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              GymFlow AI • Active now
            </p>
          </div>
          <div className="flex gap-3 text-white/60">
            <Phone className="w-4 h-4" />
          </div>
        </div>

        {/* Chat area */}
        <div
          className="px-3 py-3 space-y-2 overflow-y-auto"
          style={{
            background: "#0B141A",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M0 0h60v60H0z' fill='%23' /%3E%3Cpath opacity='0.03' d='M30 0v60M0 30h60' stroke='%23fff' stroke-width='1'/%3E%3C/svg%3E")`,
            minHeight: "360px",
            maxHeight: "360px",
          }}
        >
          {/* Date chip */}
          <div className="flex justify-center">
            <span className="text-[9px] text-white/40 bg-white/5 px-3 py-0.5 rounded-full">
              TODAY
            </span>
          </div>

          {messages.slice(0, visibleCount).map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`flex ${msg.sender === "customer" ? "justify-end" : "justify-start"}`}
            >
              {msg.sender === "ai" && (
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-[7px] font-bold mr-1 mt-1 flex-shrink-0">
                  AI
                </div>
              )}
              <div
                className="max-w-[190px] rounded-xl px-3 py-2 text-[10px] leading-[1.5]"
                style={{
                  background: msg.sender === "customer" ? "#005C4B" : "#1F2C34",
                  borderRadius:
                    msg.sender === "customer"
                      ? "12px 12px 2px 12px"
                      : "12px 12px 12px 2px",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.3)",
                }}
              >
                {msg.lines && msg.lines.length > 0 ? (
                  msg.lines.map((line, i) =>
                    line === "" ? (
                      <br key={i} />
                    ) : (
                      <p key={i} className="text-white/90 whitespace-pre-wrap">
                        {line}
                      </p>
                    ),
                  )
                ) : (
                  <p className="text-white/90">{msg.text}</p>
                )}
                <div
                  className={`flex items-center gap-1 mt-1 ${msg.sender === "customer" ? "justify-end" : "justify-start"}`}
                >
                  <span className="text-white/30 text-[8px]">{msg.time}</span>
                  {msg.sender === "customer" && (
                    <svg viewBox="0 0 16 11" className="w-3 h-2 fill-blue-400">
                      <path d="M11.071.653a.75.75 0 0 1 1.238.848L7.284 9.548a.75.75 0 0 1-1.176.087L3.26 6.619a.75.75 0 1 1 1.147-.966l2.103 2.498L11.071.653Z" />
                      <path d="M14.071.653a.75.75 0 0 1 1.238.848l-5.025 8.047a.75.75 0 0 1-1.176.087L7.26 7.619a.75.75 0 1 1 1.147-.966l2.103 2.498L14.071.653Z" />
                    </svg>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Typing indicator */}
          {showTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-end gap-1"
            >
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-[7px] font-bold flex-shrink-0">
                AI
              </div>
              <div
                className="px-3 py-2 rounded-xl flex items-center gap-1"
                style={{
                  background: "#1F2C34",
                  borderRadius: "12px 12px 12px 2px",
                }}
              >
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50 inline-block" />
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50 inline-block" />
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50 inline-block" />
              </div>
            </motion.div>
          )}
        </div>

        {/* WhatsApp input bar */}
        <div
          className="px-3 py-2 flex items-center gap-2"
          style={{ background: "#1F2C34" }}
        >
          <div className="flex-1 bg-[#2A3942] rounded-full px-4 py-2 text-[10px] text-white/30">
            Type a message
          </div>
          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
              <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </div>
        </div>

        {/* Home indicator */}
        <div
          className="flex justify-center py-2"
          style={{ background: "#1F2C34" }}
        >
          <div className="w-24 h-1 bg-white/20 rounded-full" />
        </div>
      </div>
    </div>
  );
};

// ─── SECTION FADE IN ──────────────────────────────────────────────────────────
const FadeIn = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-[#0B0B0B]/80 backdrop-blur-xl border-b border-white/5"
          : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center glow-green shadow-lg">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            GymFlow <span className="gradient-text">AI</span>
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-white/50 hover:text-white text-sm font-medium transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#demo"
            className="text-white/60 hover:text-white text-sm font-medium transition-colors px-4 py-2"
          >
            Watch Demo
          </a>
          <a
            href="https://wa.me/916362191954"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-400 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-lg shadow-green-500/20 hover:shadow-green-500/40 hover:scale-105"
          >
            Book Demo
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white/60 hover:text-white transition-colors"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-[#0B0B0B]/95 backdrop-blur-xl"
          >
            <div className="px-6 py-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-white/60 hover:text-white text-base font-medium transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
              <a
                href="https://wa.me/916362191954"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-green-500 hover:bg-green-400 text-white font-semibold px-5 py-3 rounded-full transition-all"
                onClick={() => setMenuOpen(false)}
              >
                Book Free Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// ─── HERO SECTION ─────────────────────────────────────────────────────────────
const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, -60]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-20">
      {/* Background effects */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-green-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div style={{ y }} className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <Badge>AI-Powered WhatsApp Automation</Badge>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight text-white mb-6"
            >
              Your AI <span className="gradient-text">Receptionist</span>
              <br />
              for WhatsApp
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-2 mb-10"
            >
              {[
                "Answer members instantly.",
                "Book trials automatically.",
                "Convert more leads.",
                "Available 24/7.",
              ].map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-3 text-lg text-white/60 font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {line}
                </motion.p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <a
                href="https://wa.me/916362191954"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-green-500/25 hover:shadow-green-500/40 hover:scale-105"
              >
                Book Free Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#demo"
                className="flex items-center gap-2 glass hover:bg-white/5 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 border border-white/10 hover:border-white/20"
              >
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                  <div className="w-0 h-0 border-t-[4px] border-b-[4px] border-l-[7px] border-transparent border-l-white ml-0.5" />
                </div>
                Watch Demo
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {["RS", "PM", "KB", "AK"].map((initials, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-700 border-2 border-[#0B0B0B] flex items-center justify-center text-white text-xs font-bold"
                    style={{ zIndex: 4 - i }}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className="text-yellow-400 text-sm">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-white/40 text-xs">
                  Trusted by{" "}
                  <span className="text-white/70 font-semibold">
                    200+ gym owners
                  </span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="flex justify-center lg:justify-end"
          >
            <PhoneMockup messages={HERO_MESSAGES} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

// ─── LOGOS / TRUSTED BY ───────────────────────────────────────────────────────
const TrustedBy = () => (
  <section className="py-12 border-y border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <FadeIn>
        <p className="text-center text-white/25 text-sm font-medium tracking-widest uppercase mb-8">
          Trusted by gyms across India
        </p>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 items-center">
          {[
            "PowerHouse Fitness",
            "Elevate Studio",
            "Iron Empire",
            "CrossFit Ascend",
            "Flex Factory",
            "Sculpt & Burn",
          ].map((name) => (
            <span
              key={name}
              className="text-white/20 font-bold text-base tracking-tight hover:text-white/40 transition-colors cursor-default"
            >
              {name}
            </span>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

// ─── PROBLEM SECTION ──────────────────────────────────────────────────────────
const ProblemSection = () => {
  const problems = [
    {
      icon: "❌",
      title: "Staff replies late",
      desc: "Leads message at 9 PM and get a reply the next morning. By then, they've joined your competitor.",
    },
    {
      icon: "❌",
      title: "Customers leave",
      desc: "47% of leads expect a reply within 1 hour. Every minute of silence costs you a potential member.",
    },
    {
      icon: "❌",
      title: "Repetitive questions",
      desc: "Your staff answer the same 10 questions 50 times a day — wasting hours that should go toward service.",
    },
    {
      icon: "❌",
      title: "Missed enquiries",
      desc: "Evenings, weekends, holidays — enquiries pile up with no one to answer them. Revenue quietly slips away.",
    },
  ];

  return (
    <section className="py-28" id="problem">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <Badge>The Problem</Badge>
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
            You're Losing Leads <span className="gradient-text">Every Day</span>
          </h2>
          <p className="mt-4 text-white/40 text-lg max-w-xl mx-auto">
            While you focus on running the gym, enquiries are going unanswered —
            and your competitors are picking them up.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((p, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group h-full glass rounded-2xl p-6 hover:bg-white/5 transition-all duration-300 border border-white/5 hover:border-red-500/20">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-lg mb-4">
                  {p.icon}
                </div>
                <h3 className="text-white font-bold text-base mb-2">
                  {p.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── FEATURES SECTION ─────────────────────────────────────────────────────────
const FeaturesSection = () => (
  <section className="py-28" id="features">
    <div className="max-w-7xl mx-auto px-6">
      <FadeIn className="text-center mb-16">
        <Badge>Features</Badge>
        <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
          Everything Your Gym <span className="gradient-text">Needs</span>
        </h2>
        <p className="mt-4 text-white/40 text-lg max-w-xl mx-auto">
          A complete AI receptionist system built specifically for fitness
          businesses.
        </p>
      </FadeIn>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map((feature, i) => (
          <FadeIn key={i} delay={i * 0.07}>
            <div className="group h-full glass rounded-2xl p-6 hover:bg-white/5 transition-all duration-300 border border-white/5 hover:border-green-500/20 hover:shadow-lg hover:shadow-green-500/5 cursor-default">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-500/20 to-green-400/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-white font-bold text-base mb-2">
                {feature.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {feature.description}
              </p>
              <div className="mt-4 flex items-center gap-1 text-green-500/60 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <Sparkles className="w-3 h-3" /> AI Powered
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

// ─── DEMO SECTION ─────────────────────────────────────────────────────────────
const DemoSection = () => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showTyping, setShowTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  useEffect(() => {
    if (!started) return;
    if (visibleCount >= DEMO_MESSAGES.length) return;
    const isAI = DEMO_MESSAGES[visibleCount]?.sender === "ai";
    if (isAI) {
      setShowTyping(true);
      const t = setTimeout(() => {
        setShowTyping(false);
        setVisibleCount((c) => c + 1);
      }, 2000);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(
        () => setVisibleCount((c) => c + 1),
        visibleCount === 0 ? 500 : 1000,
      );
      return () => clearTimeout(t);
    }
  }, [visibleCount, started]);

  return (
    <section className="py-28 relative" id="demo">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-950/5 to-transparent pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6" ref={ref}>
        <FadeIn className="text-center mb-16">
          <Badge>Live Demo</Badge>
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
            See It In <span className="gradient-text">Action</span>
          </h2>
          <p className="mt-4 text-white/40 text-lg max-w-xl mx-auto">
            A real conversation between a prospect and GymFlow AI — exactly as
            your customers will see it.
          </p>
        </FadeIn>

        {/* Full-width chat window */}
        <FadeIn delay={0.2}>
          <div className="rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border border-white/8">
            {/* WhatsApp top bar */}
            <div
              className="flex items-center gap-4 px-6 py-4"
              style={{ background: "#1F2C34" }}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                FZ
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">FitZone Gym</p>
                <p className="text-green-400 text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse" />
                  GymFlow AI • Active
                </p>
              </div>
              <div className="flex gap-4 text-white/40">
                <Phone className="w-5 h-5" />
                <MessageSquare className="w-5 h-5" />
              </div>
            </div>

            {/* Messages */}
            <div
              className="px-6 py-6 space-y-4 min-h-[500px]"
              style={{ background: "#0B141A" }}
            >
              <div className="flex justify-center mb-6">
                <span className="text-xs text-white/30 bg-white/5 px-4 py-1 rounded-full">
                  Today, 9:41 AM
                </span>
              </div>

              {DEMO_MESSAGES.slice(0, visibleCount).map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={`flex ${msg.sender === "customer" ? "justify-end" : "justify-start"} gap-3`}
                >
                  {msg.sender === "ai" && (
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-1 shadow-lg">
                      AI
                    </div>
                  )}
                  <div
                    className="max-w-sm rounded-2xl px-5 py-3.5 text-sm leading-relaxed"
                    style={{
                      background:
                        msg.sender === "customer" ? "#005C4B" : "#1F2C34",
                      borderRadius:
                        msg.sender === "customer"
                          ? "18px 18px 4px 18px"
                          : "18px 18px 18px 4px",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                    }}
                  >
                    {msg.lines && msg.lines.length > 0 ? (
                      msg.lines.map((line, i) =>
                        line === "" ? (
                          <br key={i} />
                        ) : (
                          <p key={i} className="text-white/90">
                            {line}
                          </p>
                        ),
                      )
                    ) : (
                      <p className="text-white/90">{msg.text}</p>
                    )}
                    <div
                      className={`flex items-center gap-1.5 mt-2 ${msg.sender === "customer" ? "justify-end" : "justify-start"}`}
                    >
                      <span className="text-white/30 text-xs">{msg.time}</span>
                      {msg.sender === "customer" && (
                        <svg
                          viewBox="0 0 16 11"
                          className="w-4 h-3 fill-blue-400"
                        >
                          <path d="M11.071.653a.75.75 0 0 1 1.238.848L7.284 9.548a.75.75 0 0 1-1.176.087L3.26 6.619a.75.75 0 1 1 1.147-.966l2.103 2.498L11.071.653Z" />
                          <path d="M14.071.653a.75.75 0 0 1 1.238.848l-5.025 8.047a.75.75 0 0 1-1.176.087L7.26 7.619a.75.75 0 1 1 1.147-.966l2.103 2.498L14.071.653Z" />
                        </svg>
                      )}
                    </div>
                  </div>
                  {msg.sender === "customer" && (
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-1 shadow-lg">
                      You
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing indicator */}
              {showTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3 items-end"
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-lg">
                    AI
                  </div>
                  <div
                    className="px-4 py-3 rounded-2xl flex items-center gap-1.5"
                    style={{
                      background: "#1F2C34",
                      borderRadius: "18px 18px 18px 4px",
                    }}
                  >
                    <span className="typing-dot w-2 h-2 rounded-full bg-white/50 inline-block" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-white/50 inline-block" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-white/50 inline-block" />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input bar */}
            <div
              className="px-6 py-4 flex items-center gap-3"
              style={{ background: "#1F2C34" }}
            >
              <div className="flex-1 bg-[#2A3942] rounded-full px-5 py-3 text-sm text-white/30 font-medium">
                Type a message...
              </div>
              <button className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/30 hover:bg-green-400 transition-colors">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

// ─── FAQ SECTION ──────────────────────────────────────────────────────────────
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-28" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <Badge>FAQ</Badge>
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
            Got <span className="gradient-text">Questions?</span>
          </h2>
          <p className="mt-4 text-white/40 text-lg">
            Everything you need to know about GymFlow AI.
          </p>
        </FadeIn>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.07}>
              <div
                className={`glass rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openIndex === i
                    ? "border-green-500/30"
                    : "border-white/8 hover:border-white/15"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span
                    className={`font-semibold text-base transition-colors ${openIndex === i ? "text-green-400" : "text-white"}`}
                  >
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex-shrink-0 ml-4 ${openIndex === i ? "text-green-400" : "text-white/40"}`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <div className="px-6 pb-5 text-white/50 text-sm leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── FINAL CTA SECTION ────────────────────────────────────────────────────────
const CTASection = () => (
  <section className="py-28 relative overflow-hidden" id="contact">
    {/* Background glow */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-green-500/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-950/20 to-transparent" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-green-500/8 blur-3xl rounded-full" />
    </div>

    <div className="max-w-4xl mx-auto px-6 relative">
      <FadeIn className="text-center">
        <div className="glass-green rounded-3xl p-12 md:p-16 border border-green-500/20">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mx-auto mb-8 glow-green shadow-2xl shadow-green-500/30">
            <Bot className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Ready to Stop <span className="gradient-text">Losing Leads?</span>
          </h2>

          <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Join 200+ gym owners who never miss a lead. Book your free demo and
            see GymFlow AI live in 30 minutes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="https://wa.me/916362191954"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-10 py-4 rounded-full transition-all duration-300 shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 text-base"
            >
              Book Free Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {[
              "14-day free trial",
              "No credit card required",
              "Setup in 24 hours",
              "Cancel anytime",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-white/35 text-sm"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500/60" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
);

// ─── FOOTER ───────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer className="border-t border-white/5 py-12">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            GymFlow <span className="gradient-text">AI</span>
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-white/30 text-sm">
          {[
            "Privacy Policy",
            "Terms of Service",
            "Contact",
            "WhatsApp API",
          ].map((link) => (
            <a
              key={link}
              href="#"
              className="hover:text-white/60 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-white/20 text-sm">
          © 2025 GymFlow AI. All rights reserved.
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 text-center">
        <p className="text-white/15 text-xs">
          Built with ❤️ for gym owners who want to grow. Powered by WhatsApp
          Business API & advanced AI.
        </p>
      </div>
    </div>
  </footer>
);

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <DemoSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
