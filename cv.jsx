import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun, Moon, Mail, Phone, MapPin, Send, MessageCircle, X,
  Microscope, FlaskConical, PenLine, Trophy, ExternalLink, ChevronRight,
} from "lucide-react";

/* ---------------------------------------------------------
   DESIGN TOKENS
   Dark Masculine + Liquid Glass
   Base:    #0B0C10 (obsidian)  / Light base: #EDEBE6 (bone)
   Surface: rgba(255,255,255,.05) glass / Light: rgba(20,20,22,.04)
   Accent:  #B08D57 (aged bronze) — the one warm signature note
   Steel:   #5C6B73 (cold graphite-blue, secondary accent)
--------------------------------------------------------- */

const EXPERIENCE = [
  {
    year: "2024 — Present",
    role: "Science Olympiad Team — Biology Division",
    org: "SMAN 8 Jakarta",
    desc: "Competing in regional and national biology olympiads. Built independent study modules on molecular biology and physiology, mentored juniors on lab protocol and exam strategy.",
    tags: ["Biology", "Research", "Mentoring"],
  },
  {
    year: "2024",
    role: "Independent Developer — Personal Portfolio",
    org: "Self-directed",
    desc: "Designed and built a personal site from the ground up: dark/light theming, canvas-based science animations, and a custom chatbot widget with a regex response engine.",
    tags: ["Web Dev", "UI/UX", "JavaScript"],
  },
  {
    year: "2023 — 2024",
    role: "Field Research Contributor",
    org: "Desa Sukaruas Biosecurity Study",
    desc: "Contributed to a poultry biosecurity field documentation project — structuring findings into a multi-chapter academic site and organizing photographic field evidence.",
    tags: ["Field Research", "Documentation"],
  },
  {
    year: "2023",
    role: "Public Awareness Program — Anti-Online Gambling",
    org: "Pelajar Cerdas Jauhi Judi Online",
    desc: "Authored tiered quiz and discussion material referencing financial authorities to educate peers on the risks of online gambling.",
    tags: ["Writing", "Public Education"],
  },
];

const SKILLS = [
  { icon: Microscope, label: "Biology & Life Sciences" },
  { icon: FlaskConical, label: "Chemistry" },
  { icon: PenLine, label: "Academic & Creative Writing" },
  { icon: Trophy, label: "Olympiad Competition" },
];

const BOT_RESPONSES = [
  { test: /halo|hai|hi|hello/i, reply: "Halo! 👋 Selamat datang. Ada yang ingin kamu tanyakan tentang pengalaman atau project Gabriel?" },
  { test: /pengalaman|experience/i, reply: "Gabriel aktif di Olimpiade Sains Biologi, pernah membangun portfolio web pribadi, dan berkontribusi pada riset biosekuriti unggas. Cek bagian Experience di atas ya!" },
  { test: /kontak|contact|hubungi|email/i, reply: "Kamu bisa hubungi lewat form Contact di bawah, atau langsung email — akan terjawab secepatnya." },
  { test: /skill|kemampuan/i, reply: "Fokus utamanya di Biologi, Kimia, dan Penulisan — dipadukan dengan kemampuan dasar web development." },
  { test: /siapa|who/i, reply: "Ini adalah portfolio Lambok Gabriel Huga Nababan — pelajar SMAN 8 Jakarta dengan minat di sains dan menulis." },
];

function getBotReply(text) {
  const hit = BOT_RESPONSES.find((r) => r.test.test(text));
  return hit ? hit.reply : "Terima kasih atas pesannya! Untuk respon lebih detail, silakan gunakan form Contact di bawah. 🌿";
}

/* ---------------------------------------------------------
   GLASS PRIMITIVE
--------------------------------------------------------- */
function Glass({ as: Tag = "div", className = "", dark, children, ...props }) {
  return (
    <Tag
      className={className}
      style={{
        background: dark
          ? "linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))"
          : "linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.35))",
        backdropFilter: "blur(20px) saturate(140%)",
        WebkitBackdropFilter: "blur(20px) saturate(140%)",
        border: dark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(20,20,22,0.08)",
        boxShadow: dark
          ? "0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)"
          : "0 8px 32px rgba(20,20,22,0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default function CVSite() {
  const [dark, setDark] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Halo! Aku asisten virtual Gabriel. Tanya apa saja tentang pengalaman, skill, atau cara menghubunginya 🌿" },
  ]);
  const [input, setInput] = useState("");
  const [sent, setSent] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, chatOpen]);

  const bg = dark ? "#0B0C10" : "#EDEBE6";
  const text = dark ? "#EDEAE3" : "#14141A";
  const subtext = dark ? "#9CA3AE" : "#5A5A60";
  const accent = "#B08D57";
  const steel = "#5C6B73";

  function sendMessage(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    const reply = { from: "bot", text: getBotReply(input) };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTimeout(() => setMessages((m) => [...m, reply]), 500);
  }

  function handleSubmitContact(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark
          ? "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(176,141,87,0.12), transparent), radial-gradient(ellipse 60% 50% at 90% 20%, rgba(92,107,115,0.10), transparent), #0B0C10"
          : "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(176,141,87,0.10), transparent), #EDEBE6",
        color: text,
        fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
        transition: "background 0.5s ease, color 0.5s ease",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,300..700&display=swap');
        .display-font { font-family: 'Fraunces', serif; }
        ::selection { background: ${accent}55; }
        input::placeholder, textarea::placeholder { color: ${subtext}; }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* ============ HEADER ============ */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{ position: "sticky", top: 16, zIndex: 50, padding: "0 16px" }}
      >
        <Glass
          dark={dark}
          className="max-w-5xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl"
        >
          <div className="flex items-center gap-2">
            <div
              style={{
                width: 34, height: 34, borderRadius: 10,
                background: `linear-gradient(135deg, ${accent}, ${steel})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 800, fontSize: 14, color: "#0B0C10",
              }}
            >
              LG
            </div>
            <span className="font-semibold tracking-tight" style={{ fontSize: 15 }}>
              Lambok Gabriel
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6" style={{ fontSize: 14, color: subtext }}>
            {["About", "Experience", "Skills", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{ color: subtext, transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.target.style.color = text)}
                onMouseLeave={(e) => (e.target.style.color = subtext)}
              >
                {item}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            style={{
              width: 38, height: 38, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              background: dark ? "rgba(255,255,255,0.08)" : "rgba(20,20,22,0.06)",
              border: dark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(20,20,22,0.1)",
              cursor: "pointer",
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? "moon" : "sun"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{ display: "flex" }}
              >
                {dark ? <Moon size={17} color={text} /> : <Sun size={17} color={text} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </Glass>
      </motion.header>

      {/* ============ HERO ============ */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center relative">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ color: accent, letterSpacing: 3, fontSize: 12, fontWeight: 600 }}
        >
          BIOLOGY · CHEMISTRY · WRITING
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="display-font"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 600, lineHeight: 1.05, marginTop: 12 }}
        >
          Lambok Gabriel <br />
          <span style={{ color: accent, fontStyle: "italic" }}>Huga Nababan</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ color: subtext, maxWidth: 560, margin: "20px auto 0", fontSize: 16, lineHeight: 1.7 }}
        >
          High school student at SMAN 8 Jakarta, pursuing science olympiad excellence in
          biology while building independent web projects on the side. Curious by discipline,
          precise by habit.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-3 mt-8"
        >
          <a href="#contact">
            <Glass dark={dark} className="px-6 py-3 rounded-full flex items-center gap-2 cursor-pointer" style={{ fontSize: 14, fontWeight: 600 }}>
              Get in touch <ChevronRight size={15} />
            </Glass>
          </a>
          <a href="#experience">
            <div
              className="px-6 py-3 rounded-full flex items-center gap-2 cursor-pointer"
              style={{ fontSize: 14, fontWeight: 600, border: `1px solid ${dark ? "rgba(255,255,255,0.12)" : "rgba(20,20,22,0.12)"}`, color: subtext }}
            >
              View experience
            </div>
          </a>
        </motion.div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-12">
        <Glass dark={dark} className="rounded-3xl p-8 md:p-12">
          <p style={{ color: accent, fontSize: 12, fontWeight: 700, letterSpacing: 2 }}>ABOUT</p>
          <h2 className="display-font" style={{ fontSize: 28, marginTop: 8, fontWeight: 600 }}>
            A scientist's discipline, a writer's curiosity.
          </h2>
          <p style={{ color: subtext, marginTop: 14, fontSize: 15.5, lineHeight: 1.8, maxWidth: 680 }}>
            Gabriel approaches every subject — biology, chemistry, or a blank page — with the
            same instinct: understand the structure before touching the surface. That habit shows
            up in olympiad preparation, in field research documentation, and in the lines of code
            behind this very site.
          </p>
        </Glass>
      </section>

      {/* ============ EXPERIENCE ============ */}
      <section id="experience" className="max-w-5xl mx-auto px-6 py-12">
        <p style={{ color: accent, fontSize: 12, fontWeight: 700, letterSpacing: 2 }}>EXPERIENCE</p>
        <h2 className="display-font" style={{ fontSize: 28, marginTop: 8, fontWeight: 600, marginBottom: 32 }}>
          A working timeline.
        </h2>

        <div style={{ position: "relative", paddingLeft: 28 }}>
          <div
            style={{
              position: "absolute", left: 6, top: 6, bottom: 6, width: 2,
              background: `linear-gradient(${dark ? "180deg" : "180deg"}, ${accent}, transparent)`,
            }}
          />
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              style={{ position: "relative", marginBottom: 24 }}
            >
              <div
                style={{
                  position: "absolute", left: -28, top: 22, width: 10, height: 10, borderRadius: "50%",
                  background: accent, boxShadow: `0 0 0 4px ${dark ? "rgba(176,141,87,0.15)" : "rgba(176,141,87,0.2)"}`,
                }}
              />
              <Glass dark={dark} className="rounded-2xl p-6 hover:translate-y-[-2px]" style={{ transition: "transform 0.25s ease" }}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 style={{ fontWeight: 700, fontSize: 17 }}>{exp.role}</h3>
                  <span style={{ color: accent, fontSize: 13, fontWeight: 600 }}>{exp.year}</span>
                </div>
                <p style={{ color: steel, fontSize: 13.5, marginTop: 2, fontWeight: 500 }}>{exp.org}</p>
                <p style={{ color: subtext, fontSize: 14.5, lineHeight: 1.7, marginTop: 10 }}>{exp.desc}</p>
                <div className="flex gap-2 mt-4 flex-wrap">
                  {exp.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: 11.5, padding: "4px 10px", borderRadius: 999,
                        background: dark ? "rgba(255,255,255,0.06)" : "rgba(20,20,22,0.06)",
                        color: subtext,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Glass>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ SKILLS ============ */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-12">
        <p style={{ color: accent, fontSize: 12, fontWeight: 700, letterSpacing: 2 }}>FOCUS AREAS</p>
        <h2 className="display-font" style={{ fontSize: 28, marginTop: 8, fontWeight: 600, marginBottom: 28 }}>
          Where the time goes.
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {SKILLS.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Glass dark={dark} className="rounded-2xl p-5 flex flex-col gap-3 items-start h-full">
                <div
                  style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: `linear-gradient(135deg, ${accent}33, ${steel}22)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  <Icon size={18} color={accent} />
                </div>
                <span style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.4 }}>{label}</span>
              </Glass>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-12">
        <p style={{ color: accent, fontSize: 12, fontWeight: 700, letterSpacing: 2 }}>CONTACT</p>
        <h2 className="display-font" style={{ fontSize: 28, marginTop: 8, fontWeight: 600, marginBottom: 28 }}>
          Let's talk.
        </h2>

        <Glass dark={dark} className="rounded-3xl p-8 md:p-10 grid md:grid-cols-2 gap-10">
          <div>
            <p style={{ color: subtext, fontSize: 14.5, lineHeight: 1.8 }}>
              Open to academic collaborations, science communication projects, or just a good
              conversation about biology. Reach out below.
            </p>
            <div className="flex flex-col gap-4 mt-8">
              {[
                { icon: Mail, label: "lambok.gabriel@example.com" },
                { icon: Phone, label: "+62 8xx-xxxx-xxxx" },
                { icon: MapPin, label: "Jakarta, Indonesia" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3" style={{ fontSize: 14 }}>
                  <div
                    style={{
                      width: 32, height: 32, borderRadius: 9, display: "flex",
                      alignItems: "center", justifyContent: "center",
                      background: dark ? "rgba(255,255,255,0.06)" : "rgba(20,20,22,0.06)",
                    }}
                  >
                    <Icon size={15} color={accent} />
                  </div>
                  <span style={{ color: subtext }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmitContact} className="flex flex-col gap-4">
            {["Name", "Email"].map((ph) => (
              <input
                key={ph}
                required
                type={ph === "Email" ? "email" : "text"}
                placeholder={ph}
                style={{
                  background: dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.5)",
                  border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(20,20,22,0.1)"}`,
                  borderRadius: 12, padding: "12px 14px", fontSize: 14, color: text,
                  outline: "none", transition: "box-shadow 0.25s, border-color 0.25s",
                }}
                onFocus={(e) => {
                  e.target.style.boxShadow = `0 0 0 3px ${accent}33`;
                  e.target.style.borderColor = accent;
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = "none";
                  e.target.style.borderColor = dark ? "rgba(255,255,255,0.1)" : "rgba(20,20,22,0.1)";
                }}
              />
            ))}
            <textarea
              required
              placeholder="Message"
              rows={4}
              style={{
                background: dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.5)",
                border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(20,20,22,0.1)"}`,
                borderRadius: 12, padding: "12px 14px", fontSize: 14, color: text,
                outline: "none", resize: "none", transition: "box-shadow 0.25s, border-color 0.25s",
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = `0 0 0 3px ${accent}33`;
                e.target.style.borderColor = accent;
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = "none";
                e.target.style.borderColor = dark ? "rgba(255,255,255,0.1)" : "rgba(20,20,22,0.1)";
              }}
            />
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              style={{
                background: `linear-gradient(135deg, ${accent}, #8a6d3f)`,
                color: "#0B0C10", fontWeight: 700, fontSize: 14, borderRadius: 12,
                padding: "12px 0", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}
            >
              {sent ? "Message sent ✓" : <>Send message <Send size={15} /></>}
            </motion.button>
          </form>
        </Glass>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="px-4 pb-6 pt-4">
        <Glass dark={dark} className="max-w-5xl mx-auto rounded-2xl px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <span style={{ fontSize: 13, color: subtext }}>
            © 2026 Lambok Gabriel Huga Nababan. All rights reserved.
          </span>
          <div className="flex gap-4" style={{ fontSize: 13, color: subtext }}>
            <a href="#about" style={{ color: subtext }}>About</a>
            <a href="#experience" style={{ color: subtext }}>Experience</a>
            <a href="#contact" style={{ color: subtext }}>Contact</a>
          </div>
        </Glass>
      </footer>

      {/* ============ CHATBOT ============ */}
      <div style={{ position: "fixed", bottom: 22, right: 22, zIndex: 60 }}>
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              style={{ marginBottom: 14, width: 320, maxWidth: "85vw" }}
            >
              <Glass dark={dark} className="rounded-3xl overflow-hidden flex flex-col" style={{ height: 420 }}>
                {/* chat header */}
                <div
                  className="flex items-center justify-between px-4 py-3"
                  style={{ borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(20,20,22,0.08)"}` }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      style={{
                        width: 28, height: 28, borderRadius: "50%",
                        background: `linear-gradient(135deg, ${accent}, ${steel})`,
                      }}
                    />
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 700 }}>Gabriel's Assistant</p>
                      <p style={{ fontSize: 10.5, color: subtext }}>Usually replies instantly</p>
                    </div>
                  </div>
                  <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                    <X size={17} color={subtext} />
                  </button>
                </div>

                {/* messages */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
                  {messages.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        alignSelf: m.from === "bot" ? "flex-start" : "flex-end",
                        maxWidth: "85%",
                        background: m.from === "bot"
                          ? (dark ? "rgba(255,255,255,0.07)" : "rgba(20,20,22,0.06)")
                          : `linear-gradient(135deg, ${accent}, #8a6d3f)`,
                        color: m.from === "bot" ? text : "#0B0C10",
                        borderRadius: 14, padding: "9px 13px", fontSize: 13, lineHeight: 1.5,
                      }}
                    >
                      {m.text}
                    </motion.div>
                  ))}
                </div>

                {/* input */}
                <form onSubmit={sendMessage} className="flex gap-2 p-3" style={{ borderTop: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(20,20,22,0.08)"}` }}>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Tulis pesan..."
                    style={{
                      flex: 1, background: dark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.6)",
                      border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(20,20,22,0.1)"}`,
                      borderRadius: 999, padding: "8px 14px", fontSize: 13, color: text, outline: "none",
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      width: 36, height: 36, borderRadius: "50%", border: "none", cursor: "pointer",
                      background: `linear-gradient(135deg, ${accent}, #8a6d3f)`,
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                    }}
                  >
                    <Send size={14} color="#0B0C10" />
                  </button>
                </form>
              </Glass>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileTap={{ scale: 0.92 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => setChatOpen((v) => !v)}
          style={{
            width: 56, height: 56, borderRadius: "50%", border: "none", cursor: "pointer",
            background: `linear-gradient(135deg, ${accent}, ${steel})`,
            boxShadow: `0 8px 24px rgba(176,141,87,0.4)`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={chatOpen ? "x" : "chat"} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              {chatOpen ? <X size={22} color="#0B0C10" /> : <MessageCircle size={22} color="#0B0C10" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
