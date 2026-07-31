import { useState, useEffect, useRef } from "react";
import { Github, Linkedin, Mail, ExternalLink, Code2, Download, ChevronRight, Trophy, Star, Zap, Database, Globe, Server, Layers, CheckCircle2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Project {
  title: string;
  stack: string[];
  tagline: string;
  description: string;
  codeUrl: string;
  demoUrl: string;
  accent: string;
  image: string;
}

interface Achievement {
  year: string;
  title: string;
  org: string;
  detail: string;
  icon: typeof Trophy;
  color: string;
}

interface Skill {
  name: string;
  level: number;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PROJECTS: Project[] = [
  {
    title: "Trainistry",
    stack: ["React.js", "Node.js", "MongoDB", "Express.js"],
    tagline: "MERN STACK",
    description: "A full-stack platform connecting trainers with industry opportunities. Implemented database models, RESTful APIs, and responsive UI with Git-based collaboration.",
    codeUrl: "https://github.com/BKsodhi",
    demoUrl: "https://trainistry-where-trainers-meet-indu.vercel.app/",
    accent: "#22D3EE",
    image: "/trainistry.png",
  },
  {
    title: "Path2Tech",
    stack: ["Spring Boot", "Java", "SQL"],
    tagline: "JAVA / SPRING BOOT",
    description: "A full-stack interview preparation and career tracking platform. Designed REST APIs and integrated SQL databases for user progress tracking and analytics.",
    codeUrl: "https://github.com/BKsodhi",
    demoUrl: "#",
    accent: "#8B5CF6",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=500&fit=crop&auto=format",
  },
  {
    title: "AssistMe",
    stack: ["Spring Boot", "MySQL", "Java"],
    tagline: "BACKEND / SERVICES",
    description: "A web application connecting volunteers with people seeking assistance. Designed database schemas, secure data handling, and RESTful backend services.",
    codeUrl: "https://github.com/BKsodhi",
    demoUrl: "#",
    accent: "#34D399",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=500&fit=crop&auto=format",
  },
];

const ACHIEVEMENTS: Achievement[] = [
  {
    year: "2026",
    title: "Finalist (Team Lead) — Deloitte Hacksplosion",
    org: "Deloitte",
    detail: "Demonstrated advanced problem solving and technical implementation in a highly competitive national hackathon.",
    icon: Trophy,
    color: "#22D3EE",
  },
  {
    year: "2024",
    title: "Smart India Hackathon — Round 2",
    org: "Ministry of Education",
    detail: "Advanced to the second round for developing a highly scalable real-world solution addressing critical challenges.",
    icon: Star,
    color: "#8B5CF6",
  },
  {
    year: "2024",
    title: "Finalist — Avinya 2.0",
    org: "Avinya",
    detail: "Recognized for creative technical problem-solving in a fast-paced environment.",
    icon: Zap,
    color: "#34D399",
  },
  {
    year: "2024",
    title: "Finalist (Team Lead) — Open Source Chandigarh",
    org: "OSC",
    detail: "Led the team to finals with an innovative open-source project implementation.",
    icon: Star,
    color: "#F59E0B",
  },
  {
    year: "2023",
    title: "Top Project Team (Team Lead) — Tech Abhivyakti 2.0",
    org: "Tech Abhivyakti",
    detail: "Recognized for outstanding innovation and teamwork in designing and delivering a creative technical solution.",
    icon: Trophy,
    color: "#EC4899",
  },
  {
    year: "2024",
    title: "Participant — HackIndia (Spark 4)",
    org: "HackIndia",
    detail: "Participated and collaborated on competitive problem solving.",
    icon: Zap,
    color: "#6366F1",
  },
];

const SKILLS = {
  Frontend: [
    { name: "React.js", level: 90 },
    { name: "JavaScript", level: 90 },
    { name: "HTML5 & CSS3", level: 95 },
    { name: "Responsive Web Design", level: 85 },
  ],
  Backend: [
    { name: "Java & Spring Boot", level: 85 },
    { name: "Node.js & Express", level: 88 },
    { name: "REST APIs", level: 90 },
    { name: "JDBC", level: 80 },
  ],
  Database: [
    { name: "MySQL", level: 90 },
    { name: "MongoDB", level: 85 },
    { name: "PostgreSQL", level: 80 },
    { name: "SQLite", level: 85 },
  ],
};

// ─── Code Snippets for Hero ────────────────────────────────────────────────────
const CODE_LINES = [
  { text: "const buildFuture = async () => {", color: "#22D3EE" },
  { text: "  const skills = await learn([", color: "#D1D5DB" },
  { text: '    "React", "Spring Boot",', color: "#8B5CF6" },
  { text: '    "PostgreSQL", "TypeScript"', color: "#8B5CF6" },
  { text: "  ]);", color: "#D1D5DB" },
  { text: "  return ship(skills);", color: "#34D399" },
  { text: "};", color: "#22D3EE" },
  { text: "", color: "" },
  { text: "// Output: ✓ Production-ready", color: "#6B7280" },
];

// ─── Animated Code Editor ──────────────────────────────────────────────────────
function CodeEditor() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [charCounts, setCharCounts] = useState<number[]>(Array(CODE_LINES.length).fill(0));

  useEffect(() => {
    let lineIdx = 0;
    let charIdx = 0;
    const interval = setInterval(() => {
      if (lineIdx >= CODE_LINES.length) {
        setTimeout(() => {
          setVisibleLines(0);
          setCharCounts(Array(CODE_LINES.length).fill(0));
          lineIdx = 0;
          charIdx = 0;
        }, 2000);
        return;
      }
      const currentLine = CODE_LINES[lineIdx];
      if (charIdx <= currentLine.text.length) {
        setVisibleLines(lineIdx + 1);
        setCharCounts(prev => {
          const next = [...prev];
          next[lineIdx] = charIdx;
          return next;
        });
        charIdx++;
      } else {
        lineIdx++;
        charIdx = 0;
      }
    }, 35);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-md">
      {/* Glow backdrop */}
      <div className="absolute inset-0 rounded-2xl blur-2xl opacity-20" style={{ background: "radial-gradient(ellipse at 50% 50%, #22D3EE 0%, #8B5CF6 60%, transparent 100%)" }} />
      <div
        className="relative rounded-2xl overflow-hidden border"
        style={{ borderColor: "rgba(34,211,238,0.2)", background: "rgba(17,24,39,0.85)", backdropFilter: "blur(20px)" }}
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.3)" }}>
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-3 text-xs font-mono" style={{ color: "#6B7280" }}>portfolio.tsx</span>
        </div>
        {/* Code content */}
        <div className="p-5 font-mono text-sm leading-relaxed min-h-[220px]">
          {CODE_LINES.slice(0, visibleLines).map((line, i) => (
            <div key={i} className="flex">
              <span className="w-6 text-xs mr-4 select-none" style={{ color: "#374151" }}>{i + 1}</span>
              <span style={{ color: line.color || "#D1D5DB" }}>
                {line.text.slice(0, charCounts[i])}
                {i === visibleLines - 1 && (
                  <span className="inline-block w-0.5 h-4 ml-px align-middle animate-pulse" style={{ background: "#22D3EE" }} />
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Network Graph Animation ───────────────────────────────────────────────────
function NetworkGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    const nodes = Array.from({ length: 18 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 3 + 1.5,
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      nodes.forEach(n => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(34,211,238,${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34,211,238,0.6)";
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <canvas
      ref={canvasRef}
      width={380}
      height={280}
      className="absolute inset-0 w-full h-full opacity-50"
    />
  );
}

// ─── Skill Card ────────────────────────────────────────────────────────────────
function SkillCard({ skill }: { skill: Skill }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group flex items-center justify-between px-4 py-2.5 rounded-xl cursor-default transition-all duration-300"
      style={{
        background: hovered ? "rgba(34,211,238,0.08)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? "rgba(34,211,238,0.35)" : "rgba(255,255,255,0.06)"}`,
        boxShadow: hovered ? "0 0 20px rgba(34,211,238,0.12)" : "none",
      }}
    >
      <span className="text-sm font-medium transition-colors duration-300" style={{ color: hovered ? "#22D3EE" : "#D1D5DB" }}>
        {skill.name}
      </span>
      <div className="flex items-center gap-2">
        <div className="w-20 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${skill.level}%`,
              background: hovered
                ? "linear-gradient(90deg, #22D3EE, #8B5CF6)"
                : "rgba(34,211,238,0.5)",
            }}
          />
        </div>
        <span className="text-xs font-mono" style={{ color: "#6B7280" }}>{skill.level}%</span>
      </div>
    </div>
  );
}

// ─── Project Card ──────────────────────────────────────────────────────────────
function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden transition-all duration-500"
      style={{
        background: "#111827",
        border: `1px solid ${hovered ? project.accent + "50" : "rgba(255,255,255,0.07)"}`,
        boxShadow: hovered ? `0 8px 40px ${project.accent}20, 0 0 0 1px ${project.accent}30` : "0 4px 20px rgba(0,0,0,0.4)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      {/* Image with overlay */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to bottom, rgba(11,17,32,0.3) 0%, rgba(11,17,32,0.85) 100%)` }}
        />
        <div className="absolute bottom-3 left-4">
          <span
            className="text-xs font-mono font-semibold tracking-widest px-2.5 py-1 rounded-md"
            style={{ background: project.accent + "20", color: project.accent, border: `1px solid ${project.accent}40` }}
          >
            {project.tagline}
          </span>
        </div>
      </div>
      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "#9CA3AF" }}>{project.description}</p>
        {/* Tech chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.map(tech => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-lg font-medium"
              style={{ background: "rgba(255,255,255,0.05)", color: "#D1D5DB", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              {tech}
            </span>
          ))}
        </div>
        {/* Links */}
        <div className="flex gap-3">
          <a
            href={project.codeUrl}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg transition-all duration-200"
            style={{ color: "#D1D5DB", border: "1px solid rgba(255,255,255,0.1)" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = project.accent; (e.currentTarget as HTMLElement).style.borderColor = project.accent + "60"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#D1D5DB"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
          >
            <Code2 size={14} /> Code
          </a>
          <a
            href={project.demoUrl}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg transition-all duration-200"
            style={{ color: project.accent, border: `1px solid ${project.accent}40`, background: project.accent + "10" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = project.accent + "20"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = project.accent + "10"; }}
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── Section Header ────────────────────────────────────────────────────────────
function SectionHeader({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-14">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-mono tracking-widest uppercase px-3 py-1 rounded-full" style={{ color: "#22D3EE", background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)" }}>
          {label}
        </span>
        <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, rgba(34,211,238,0.3), transparent)" }} />
      </div>
      <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-base max-w-xl" style={{ color: "#9CA3AF" }}>{subtitle}</p>}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activeNav, setActiveNav] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Web3Forms State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    website: string;
    services: string[];
    projectType: string;
    budget: string;
    timeline: string;
    notes: string;
  }>({
    name: "",
    email: "",
    website: "",
    services: [],
    projectType: "",
    budget: "",
    timeline: "",
    notes: ""
  });

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "23160e28-9d37-4401-89f4-7bba6e34e3f8",
          ...formData
        })
      });
      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", website: "", services: [], projectType: "", budget: "", timeline: "", notes: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "stack", label: "Stack" },
    { id: "projects", label: "Projects" },
    { id: "hackathons", label: "Hackathons" },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen" style={{ background: "#0B1120", fontFamily: "'Inter', sans-serif" }}>

      {/* ── Ambient background blobs ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: "#22D3EE" }} />
        <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-8" style={{ background: "#8B5CF6" }} />
        <div className="absolute bottom-1/3 left-10 w-64 h-64 rounded-full blur-3xl opacity-6" style={{ background: "#22D3EE" }} />
      </div>

      {/* ── Glassmorphism Nav ── */}
      <nav
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500"
        style={{ width: "min(720px, calc(100vw - 2rem))" }}
      >
        <div
          className="flex items-center justify-between px-6 py-3 rounded-2xl"
          style={{
            background: scrolled ? "rgba(11,17,32,0.85)" : "rgba(11,17,32,0.6)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(34,211,238,0.15)",
            boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)" : "0 4px 16px rgba(0,0,0,0.2)",
          }}
        >
          <button
            onClick={() => scrollTo("home")}
            className="font-mono text-sm font-semibold tracking-wider transition-colors duration-200"
            style={{ color: "#22D3EE" }}
          >
            bksodhi<span style={{ color: "#8B5CF6" }}>.</span>tech
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  color: activeNav === link.id ? "#22D3EE" : "#9CA3AF",
                  background: activeNav === link.id ? "rgba(34,211,238,0.1)" : "transparent",
                }}
                onMouseEnter={e => { if (activeNav !== link.id) (e.currentTarget as HTMLElement).style.color = "#D1D5DB"; }}
                onMouseLeave={e => { if (activeNav !== link.id) (e.currentTarget as HTMLElement).style.color = "#9CA3AF"; }}
              >
                {link.label}
              </button>
            ))}
          </div>

          <a
            href="/resume.pdf" download="Bhavnoor_Kaur_Sodhi.pdf"
            className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #22D3EE, #8B5CF6)",
              color: "#0B1120",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.85"; (e.currentTarget as HTMLElement).style.transform = "scale(1.03)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
          >
            <Download size={13} /> Resume
          </a>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-1.5 rounded-lg transition-colors"
            style={{ color: "#D1D5DB" }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="space-y-1">
              <span className="block w-5 h-0.5 bg-current" />
              <span className="block w-5 h-0.5 bg-current" />
              <span className="block w-5 h-0.5 bg-current" />
            </div>
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div
            className="mt-2 rounded-2xl p-3 flex flex-col gap-1"
            style={{ background: "rgba(17,24,39,0.95)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                style={{ color: activeNav === link.id ? "#22D3EE" : "#D1D5DB", background: activeNav === link.id ? "rgba(34,211,238,0.1)" : "transparent" }}
              >
                {link.label}
              </button>
            ))}
            <a href="/resume.pdf" download="Bhavnoor_Kaur_Sodhi.pdf" className="mt-1 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "linear-gradient(135deg, #22D3EE, #8B5CF6)", color: "#0B1120" }}>
              <Download size={14} /> Resume
            </a>
          </div>
        )}
      </nav>

      {/* ── Hero Section ── */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#22D3EE" }} />
                <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#22D3EE" }}>
                  Available for 2027 SDE roles
                </span>
              </div>
              <div>
                <p className="text-lg font-light mb-2" style={{ color: "#9CA3AF" }}>Hi there, I'm</p>
                <h1
                  className="text-5xl md:text-6xl font-black leading-tight"
                  style={{
                    background: "linear-gradient(135deg, #FFFFFF 0%, #D1D5DB 60%, #22D3EE 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Bhavnoor<br />Kaur.
                </h1>
              </div>
              <h2 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: "#F9FAFB" }}>
                I build scalable,{" "}
                <span style={{ color: "#22D3EE" }}>full-stack</span>{" "}
                software solutions.
              </h2>
              <p className="text-base leading-relaxed max-w-md" style={{ color: "#9CA3AF" }}>
                Software Development Engineer Aspirant — 9.0 CGPA, Deloitte hackathon finalist, and passionate about crafting high-performance systems at scale.
              </p>
              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => scrollTo("projects")}
                  className="group flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
                  style={{ background: "linear-gradient(135deg, #22D3EE, #8B5CF6)", color: "#0B1120" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(34,211,238,0.35)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
                >
                  View My Projects <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
                <a
                  href="/resume.pdf" download="Bhavnoor_Kaur_Sodhi.pdf"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
                  style={{ color: "#22D3EE", border: "1px solid rgba(34,211,238,0.35)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(34,211,238,0.08)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >
                  <Download size={15} /> Download Resume
                </a>
              </div>
              {/* Stats */}
              <div className="flex gap-8 pt-4">
                {[
                  { value: "9.0", label: "CGPA" },
                  { value: "4+", label: "Hackathons" },
                  { value: "3+", label: "Projects" },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="text-2xl font-black" style={{ color: "#22D3EE" }}>{stat.value}</div>
                    <div className="text-xs mt-0.5 font-mono" style={{ color: "#6B7280" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Code Editor + Network Graph */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center opacity-30">
                <div className="relative w-full h-72">
                  <NetworkGraph />
                </div>
              </div>
              <CodeEditor />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs font-mono" style={{ color: "#374151" }}>scroll</span>
          <div className="w-px h-8" style={{ background: "linear-gradient(to bottom, rgba(34,211,238,0.5), transparent)" }} />
        </div>
      </section>

      {/* ── Tech Stack Section ── */}
      <section id="stack" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            label="01 — Tech Stack"
            title="Tools of the Trade"
            subtitle="Production-grade skills across the full development lifecycle — from pixel to pipeline."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {(Object.entries(SKILLS) as [string, Skill[]][]).map(([category, skills], ci) => {
              const icons = [<Globe key="g" size={16} />, <Server key="s" size={16} />, <Database key="d" size={16} />];
              const colors = ["#22D3EE", "#8B5CF6", "#34D399"];
              return (
                <div
                  key={category}
                  className="rounded-2xl p-5"
                  style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: colors[ci] + "15", color: colors[ci] }}
                    >
                      {icons[ci]}
                    </div>
                    <span className="text-sm font-semibold" style={{ color: colors[ci] }}>{category}</span>
                  </div>
                  <div className="space-y-2.5">
                    {skills.map(skill => <SkillCard key={skill.name} skill={skill} />)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional tech chips */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {["Git & GitHub", "Docker", "AWS EC2", "CI/CD", "Figma", "Linux", "Agile / Scrum", "Jest", "Postman"].map(tech => (
              <span
                key={tech}
                className="text-xs px-3.5 py-1.5 rounded-full font-medium transition-all duration-200 cursor-default"
                style={{
                  color: "#D1D5DB",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.color = "#22D3EE";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(34,211,238,0.4)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(34,211,238,0.07)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 16px rgba(34,211,238,0.15)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = "#D1D5DB";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {tech}
              </span>
            ))}
          </div>
          {/* Certifications */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold mb-4" style={{ color: "#9CA3AF" }}>Certifications</h3>
            <div className="flex flex-wrap gap-2.5">
              {["Blockchain for Financial Services", "Network Fundamentals", "IEEE English for Technical Professionals", "Cloud Computing & System Design Basics", "Nutanix Certified"].map(cert => (
                <span
                  key={cert}
                  className="text-xs px-3.5 py-1.5 rounded-full font-medium transition-all duration-200 cursor-default"
                  style={{
                    color: "#D1D5DB",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.color = "#8B5CF6";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.4)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.07)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 0 16px rgba(139,92,246,0.15)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.color = "#D1D5DB";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Projects Section ── */}
      <section id="projects" className="py-24" style={{ background: "rgba(17,24,39,0.4)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            label="02 — Featured Work"
            title="Projects That Ship"
            subtitle="Each project is an exercise in shipping fast, designing for scale, and solving real problems."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map(project => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Hackathons / Timeline Section ── */}
      <section id="hackathons" className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader
            label="03 — Achievements"
            title="Consistent Under Pressure"
            subtitle="A track record built across competitive hackathons and academic excellence."
          />

          {/* Timeline */}
          <div className="relative">
            {/* Center line */}
            <div
              className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -translate-x-0.5"
              style={{ background: "linear-gradient(to bottom, rgba(34,211,238,0.6), rgba(139,92,246,0.6), rgba(34,211,238,0.1))" }}
            />

            <div className="space-y-10">
              {ACHIEVEMENTS.map((item, i) => {
                const Icon = item.icon;
                const isRight = i % 2 !== 0;
                return (
                  <div
                    key={i}
                    className={`relative flex items-start gap-6 md:gap-0 ${isRight ? "md:flex-row-reverse" : ""}`}
                  >
                    {/* Content card */}
                    <div className={`md:w-[calc(50%-2.5rem)] ${isRight ? "md:mr-10" : "md:ml-10"} ml-16 md:ml-0`}>
                      <div
                        className="group rounded-2xl p-5 transition-all duration-300"
                        style={{
                          background: "#111827",
                          border: `1px solid rgba(255,255,255,0.07)`,
                        }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLElement).style.borderColor = item.color + "40";
                          (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 24px ${item.color}18`;
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                          (e.currentTarget as HTMLElement).style.boxShadow = "none";
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono" style={{ color: item.color }}>{item.year}</span>
                          <span className="text-xs" style={{ color: "#4B5563" }}>{item.org}</span>
                        </div>
                        <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-sm leading-relaxed" style={{ color: "#9CA3AF" }}>{item.detail}</p>
                      </div>
                    </div>

                    {/* Node — positioned on timeline */}
                    <div
                      className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300"
                      style={{
                        background: "#0B1120",
                        borderColor: item.color,
                        boxShadow: `0 0 20px ${item.color}50, 0 0 8px ${item.color}30`,
                        color: item.color,
                      }}
                    >
                      <Icon size={16} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact & Footer ── */}
      <section id="contact" className="py-24 relative">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(34,211,238,0.06) 0%, transparent 60%)" }}
        />
        <div className="max-w-5xl mx-auto px-6 relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* Left Column - Copy & Socials */}
            <div>
              <div className="mb-6">
                <span className="text-xs font-mono tracking-widest uppercase px-3 py-1 rounded-full" style={{ color: "#22D3EE", background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)" }}>
                  04 — Let's Talk
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-white leading-tight">
                Let's Build Something
                <br /><span style={{ color: "#22D3EE" }}> Great.</span>
              </h2>
              <p className="text-lg mb-10 leading-relaxed max-w-md" style={{ color: "#9CA3AF" }}>
                Currently seeking 2027 SDE roles. I'm open to full-time positions, internships, and exciting side projects. Fill out the form or drop an email!
              </p>

              {/* Social links */}
              <div className="flex gap-4">
                {[
                  { icon: Mail, label: "Email", href: "mailto:sodhibhavnoor29@gmail.com", color: "#22D3EE" },
                  { icon: Github, label: "GitHub", href: "https://github.com/BKsodhi", color: "#D1D5DB" },
                  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/bhavnoor-kaur-a192132ba", color: "#8B5CF6" },
                ].map(social => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      title={social.label}
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: social.color }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.background = social.color + "15";
                        (e.currentTarget as HTMLElement).style.borderColor = social.color + "50";
                        (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 20px ${social.color}25`;
                        (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                        (e.currentTarget as HTMLElement).style.boxShadow = "none";
                        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                      }}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Column - CTA Button */}
            <div className="flex justify-center md:justify-end items-center">
              <button
                onClick={() => setIsModalOpen(true)}
                className="group relative px-8 py-5 rounded-2xl font-bold text-lg overflow-hidden transition-all hover:scale-105"
                style={{ background: "rgba(34,211,238,0.1)", color: "#22D3EE", border: "1px solid rgba(34,211,238,0.4)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity" />
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-2xl blur-lg opacity-20 group-hover:opacity-50 transition-opacity" />
                <span className="relative z-10 flex items-center gap-2">Initiate Collaboration <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" /></span>
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px mt-20 mb-8" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }} />

          {/* Footer */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs" style={{ color: "#4B5563" }}>
            <span className="font-mono">Ready to build at scale.</span>
            <span>
              Designed & built by{" "}
              <span style={{ color: "#22D3EE" }}>Bhavnoor Kaur</span>
            </span>
            <span className="font-mono">© 2026</span>
          </div>
        </div>
      </section>

      {/* ── Modal Overlay ── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-3xl p-8 shadow-2xl"
              style={{ background: "rgba(17,24,39,0.9)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              {/* Subtle glowing orb in background */}
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
              
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors z-20"
              >
                <X size={24} />
              </button>

              <div className="relative z-10">
                {submitStatus === "success" ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(34,211,238,0.1)", color: "#22D3EE" }}>
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Message Received.</h3>
                    <p className="mb-10 text-gray-400">I will review your vision and get back to you shortly.</p>
                    <button 
                      onClick={() => { setSubmitStatus("idle"); setIsModalOpen(false); }}
                      className="px-6 py-3 rounded-xl font-semibold transition-colors border hover:bg-cyan-500/10"
                      style={{ borderColor: "rgba(34,211,238,0.4)", color: "#22D3EE" }}
                    >
                      Close Window
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8 pr-12">
                      <h3 className="text-2xl font-bold text-white mb-2">Project Discovery</h3>
                      <p className="text-sm text-gray-400">Tell me about your vision, and I'll get back to you with next steps.</p>
                    </div>
                    
                    <form onSubmit={handleContactSubmit} className="flex flex-col gap-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[11px] font-bold tracking-widest uppercase mb-2" style={{ color: "#9CA3AF" }}>Name</label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-transparent border-b-2 py-2 outline-none transition-colors text-white"
                            style={{ borderColor: "rgba(255,255,255,0.1)" }}
                            onFocus={e => (e.currentTarget as HTMLElement).style.borderColor = "#22D3EE"}
                            onBlur={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"}
                            placeholder="e.g. Navpreet Kaur"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold tracking-widest uppercase mb-2" style={{ color: "#9CA3AF" }}>Email</label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-transparent border-b-2 py-2 outline-none transition-colors text-white"
                            style={{ borderColor: "rgba(255,255,255,0.1)" }}
                            onFocus={e => (e.currentTarget as HTMLElement).style.borderColor = "#8B5CF6"}
                            onBlur={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"}
                            placeholder="hello@example.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold tracking-widest uppercase mb-2" style={{ color: "#9CA3AF" }}>Current Website URL (Optional)</label>
                        <input
                          type="text"
                          value={formData.website}
                          onChange={e => setFormData({ ...formData, website: e.target.value })}
                          className="w-full bg-transparent border-b-2 py-2 outline-none transition-colors text-white"
                          style={{ borderColor: "rgba(255,255,255,0.1)" }}
                          onFocus={e => (e.currentTarget as HTMLElement).style.borderColor = "#22D3EE"}
                          onBlur={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"}
                          placeholder="e.g., https://yourbrand.com"
                        />
                      </div>

                      {/* Services Needed (Checkboxes) */}
                      <div>
                        <label className="block text-[11px] font-bold tracking-widest uppercase mb-4" style={{ color: "#9CA3AF" }}>What do you need help with?</label>
                        <div className="flex flex-col gap-3">
                          {[
                            "A brand-new custom website built from scratch",
                            "Redesigning my current website (moving away from templates)",
                            "Visual design & layout mockups (UI/UX)",
                            "Smooth animations and cinematic storytelling layout"
                          ].map(service => (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              className={`text-left text-sm px-4 py-3 rounded-xl border transition-all duration-300 ${formData.services.includes(service) ? 'bg-cyan-500/10 border-cyan-400 text-white shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'border-gray-700 hover:border-gray-500 text-gray-300 bg-transparent'}`}
                            >
                              {service}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Project Type (Radios) */}
                      <div>
                        <label className="block text-[11px] font-bold tracking-widest uppercase mb-4" style={{ color: "#9CA3AF" }}>Project Type / Scale</label>
                        <div className="flex flex-col gap-3">
                          {[
                            "Single Landing Page / Portfolio",
                            "Multi-Page Storytelling Website (e.g., About, Film, Tour Dates, Media)",
                            "E-Commerce / Digital Store (Selling clothing, merchandise, or tickets)",
                            "Custom Web Platform / App"
                          ].map(type => (
                            <label key={type} className="flex items-center gap-3 cursor-pointer group">
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${formData.projectType === type ? 'border-purple-400' : 'border-gray-600 group-hover:border-gray-400'}`}>
                                {formData.projectType === type && <div className="w-2.5 h-2.5 bg-purple-400 rounded-full" />}
                              </div>
                              <input 
                                type="radio" 
                                name="projectType" 
                                value={type} 
                                className="hidden"
                                checked={formData.projectType === type}
                                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                              />
                              <span className={`text-sm transition-colors ${formData.projectType === type ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'}`}>{type}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold tracking-widest uppercase mb-2" style={{ color: "#9CA3AF" }}>Estimated Investment / Budget</label>
                        <input
                          type="text"
                          required
                          value={formData.budget}
                          onChange={e => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full bg-transparent border-b-2 py-2 outline-none transition-colors text-white"
                          style={{ borderColor: "rgba(255,255,255,0.1)" }}
                          onFocus={e => (e.currentTarget as HTMLElement).style.borderColor = "#8B5CF6"}
                          onBlur={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"}
                          placeholder="$ USD or ₹ INR"
                        />
                      </div>

                      {/* Target Timeline (Radios) */}
                      <div>
                        <label className="block text-[11px] font-bold tracking-widest uppercase mb-4" style={{ color: "#9CA3AF" }}>Target Timeline</label>
                        <div className="flex flex-col gap-3">
                          {[
                            "Flexible (Whenever it's ready and perfect)",
                            "Within 30 to 45 Days",
                            "Urgent / Need it launched soon"
                          ].map(timeline => (
                            <label key={timeline} className="flex items-center gap-3 cursor-pointer group">
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${formData.timeline === timeline ? 'border-cyan-400' : 'border-gray-600 group-hover:border-gray-400'}`}>
                                {formData.timeline === timeline && <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full" />}
                              </div>
                              <input 
                                type="radio" 
                                name="timeline" 
                                value={timeline} 
                                className="hidden"
                                checked={formData.timeline === timeline}
                                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                              />
                              <span className={`text-sm transition-colors ${formData.timeline === timeline ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'}`}>{timeline}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold tracking-widest uppercase mb-2" style={{ color: "#9CA3AF" }}>Additional Requirements & Font Preferences (Optional)</label>
                        <textarea
                          value={formData.notes}
                          onChange={e => setFormData({ ...formData, notes: e.target.value })}
                          className="w-full bg-transparent border-b-2 py-2 outline-none transition-colors text-white resize-none h-24"
                          style={{ borderColor: "rgba(255,255,255,0.1)" }}
                          onFocus={e => (e.currentTarget as HTMLElement).style.borderColor = "#22D3EE"}
                          onBlur={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"}
                          placeholder="e.g., Share any design style, font preferences, or specific ideas you have in mind..."
                        />
                      </div>
                      
                      {submitStatus === "error" && (
                        <p className="text-sm text-red-400 mt-1">Something went wrong. Please try again or email me directly.</p>
                      )}
                      
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="mt-2 flex items-center justify-center gap-2 w-full py-4 rounded-xl font-bold transition-all disabled:opacity-70 group"
                        style={{ background: "linear-gradient(135deg, #22D3EE, #8B5CF6)", color: "#0B1120" }}
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
