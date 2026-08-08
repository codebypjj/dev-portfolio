/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useInView } from "framer-motion";
import {
  MapPin, Mail, Download, Linkedin, ExternalLink,
  ArrowRight, Code2, Layers, Brain, Server, BookOpen,
  ChevronRight, Zap, Globe, Database, Cpu,
  Layout, Workflow, Package, Sun, Moon, Lock, Wifi
} from "lucide-react";
import {
  SiJavascript, SiTypescript,
  SiGit, SiGithub, SiPostgresql, SiSupabase,
  SiNodedotjs, SiExpress, SiJsonwebtokens,
  SiVercel, SiN8N
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";
import { RiOpenaiFill } from "react-icons/ri";
import { image, img } from "framer-motion/client";

const ScrollProgress = ({ dark }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0%" }}
      className="fixed top-0 left-0 right-0 h-px z-50 bg-gradient-to-r from-red-700 via-red-500 to-red-300"
    />
  );
};

const TechIcon = ({ name, size = 20 }) => {
  const icons = {
    JavaScript:  { icon: SiJavascript,    color: "#F7DF1E" },
    TypeScript:  { icon: SiTypescript,    color: "#3178C6" },
    Git:         { icon: SiGit,           color: "#F05032" },
    GitHub:      { icon: SiGithub,        color: "#ffffff" },
    PostgreSQL:  { icon: SiPostgresql,    color: "#4169E1" },
    Supabase:    { icon: SiSupabase,      color: "#3ECF8E" },
    "Node.js":   { icon: SiNodedotjs,     color: "#339933" },
    "Express.js":{ icon: SiExpress,       color: "#ffffff" },
    JWT:         { icon: SiJsonwebtokens, color: "#FB015B" },
    Vercel:      { icon: SiVercel,        color: "#ffffff" },
    n8n:         { icon: SiN8N,           color: "#EA4B71" },
    ChatGPT:     { icon: TbBrandOpenai,   color: "#10A37F" },
    Claude:      { icon: RiOpenaiFill,    color: "#CC9B7A" },
  };
  const entry = icons[name];
  if (!entry) return null;
  const Icon = entry.icon;
  return (
    <motion.div
      whileHover={{ scale: 1.2, y: -2 }}
      transition={{ type: "spring", stiffness: 400 }}
      title={name}
    >
      <Icon size={size} color={entry.color} />
    </motion.div>
  );
};

const Section = ({ children, id }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.section
      id={id} ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="py-20"
    >
      {children}
    </motion.section>
  );
};

const SectionHeader = ({ number, title, dark }) => (
  <div className="flex items-end gap-4 mb-14 relative">
    <span className="absolute -top-8 left-0 text-[80px] font-bold leading-none select-none pointer-events-none"
      style={{ color: "rgba(220,38,38,0.04)", fontFamily: "Georgia, serif" }}>
      {number}
    </span>
    <span className="text-xs font-mono text-red-500 tracking-[0.25em] uppercase mb-1">{String(number).padStart(2,"0")}</span>
    <div className="w-6 h-px bg-red-600 mb-2" />
    <h2 className={`text-xl font-semibold tracking-tight mb-0 ${dark ? "text-white" : "text-gray-900"}`}>{title}</h2>
  </div>
);

const projects = [
  {
    id: 1, title: "CodeFlow AI", badge: "In Progress",
    image: "/project1.PNG",
    description: "An AI-assisted developer platform built with TypeScript and Supabase. Features user authentication, database integration, and AI-powered coding workflows.",
    tech: ["TypeScript","Supabase","PostgreSQL","Node.js","GitHub","ChatGPT","Claude"],
    github: "https://github.com/codebypjj", demo: "https://vercel.com",
  },
  {
    id: 2, title: "Signage Company Website", badge: "Deployed",
    image: "/project2.PNG",
    description: "Responsive business website for a premium signage company with modern mobile-friendly interfaces, high-quality visuals, and optimized user experience.",
    tech: ["JavaScript","Git","GitHub","Vercel"],
    github: "https://github.com/codebypjj", demo: "https://elegant-signage-maker.vercel.app/",
  },
  {
    id: 3, title: "Construction Supply Website", badge: "Deployed",
    image: "/project3.PNG",
    description: "Professional website for a construction supply company featuring service and product pages, optimized for performance and customer engagement.",
    tech: ["JavaScript","Git","GitHub","Vercel"],
    github: "https://github.com/codebypjj", demo: "https://rtaipan.vercel.app/",
  },
  {
    id: 4, title: "Beach Resort Booking System", badge: "Collaborative",
    image: "/project4.PNG",
    description: "Team-built responsive booking website. Contributed frontend UI components, performed testing and debugging across the full application.",
    tech: ["JavaScript","GitHub"],
    github: "https://github.com/codebypjj", demo: "https://codebypjj.github.io/resort-booking-system/",
  },
  {
    id: 5, title: "Personal Portfolio Website", badge: "Live",
    image: "/project5.PNG",
    description: "Responsive portfolio website showcasing software development projects with clean UI and strong usability. Continuously maintained and improved.",
    tech: ["JavaScript","GitHub","Vercel"],
    github: "https://github.com/codebypjj", demo: "https://portfolio-eta-rust-91.vercel.app/",
  },
];

const ProjectCard = ({ project, index, dark }) => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8 }}
      className="relative rounded-2xl overflow-hidden transition-all duration-500"
      style={{
        background: dark ? "rgba(10,10,10,0.8)" : "rgba(255,255,255,0.9)",
        border: `1px solid ${hovered ? "rgba(220,38,38,0.35)" : dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.08)"}`,
        boxShadow: hovered ? "0 24px 60px -12px rgba(220,38,38,0.15)" : dark ? "0 4px 30px rgba(0,0,0,0.5)" : "0 4px 30px rgba(0,0,0,0.08)",
      }}
    >
      <motion.a
        href={project.demo} target="_blank" rel="noopener noreferrer"
        className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full flex items-center justify-center border bg-black/40 backdrop-blur-sm transition-colors"
        style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}
        whileHover={{ rotate: 45, scale: 1.1, borderColor: "rgba(220,38,38,0.5)", color: "#fff" }}
        transition={{ type: "spring", stiffness: 400 }}
        title="Live Demo"
      >
        <ExternalLink size={13} />
      </motion.a>

      <div className="relative w-full aspect-video flex items-center justify-center overflow-hidden"
        style={{ background: dark ? "linear-gradient(135deg, #0a0a0a, #111)" : "linear-gradient(135deg, #f1f1f1, #e8e8e8)" }}>
        <motion.div className="absolute inset-0"
          animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.4 }}
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(220,38,38,0.08) 0%, transparent 70%)" }} />
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        <span className="absolute top-4 left-4 text-[9px] font-mono uppercase tracking-widest text-red-400/70 border border-red-500/20 bg-red-500/5 px-2 py-1 rounded-full">
          {project.badge}
        </span>
        <motion.div className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-red-600/40 to-transparent"
          animate={{ width: hovered ? "100%" : "0%" }} style={{ width: "0%" }} transition={{ duration: 0.4 }} />
      </div>

      <div className="p-6">
        <h3 className={`text-sm font-semibold tracking-tight mb-2 ${dark ? "text-white/90" : "text-gray-900"}`}>{project.title}</h3>
        <p className={`text-xs leading-relaxed mb-5 ${dark ? "text-white/30" : "text-gray-400"}`}>{project.description}</p>
        <div className="flex flex-wrap gap-3 mb-5">
          {project.tech.map((t) => <TechIcon key={t} name={t} size={16} />)}
        </div>
        <motion.a
          href={project.github} target="_blank" rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 text-[11px] font-mono tracking-wide transition-colors group ${dark ? "text-white/25 hover:text-red-400" : "text-gray-400 hover:text-red-500"}`}
          whileHover={{ x: 3 }}
        >
          <SiGithub size={12} />
          View Source
          <ChevronRight size={10} className="group-hover:translate-x-1 transition-transform" />
        </motion.a>
      </div>
    </motion.div>
  );
};

const TechCard = ({ name, Icon, color, dark }) => (
  <motion.div
    whileHover={{ y: -4, borderColor: "rgba(220,38,38,0.3)" }}
    transition={{ type: "spring", stiffness: 300 }}
    className="flex flex-col items-center gap-2.5 p-4 rounded-xl border cursor-default transition-all"
    style={{
      background: dark ? "rgba(10,10,10,0.6)" : "rgba(255,255,255,0.8)",
      borderColor: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)",
    }}
  >
    <Icon size={22} color={color} />
    <span className={`text-[10px] font-mono text-center leading-tight tracking-wide ${dark ? "text-white/25" : "text-gray-400"}`}>{name}</span>
  </motion.div>
);

const techGroups = [
  { label: "Languages", icon: Code2, items: [
    { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
    { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  ]},
  { label: "Backend & Database", icon: Server, items: [
    { name: "Node.js",    Icon: SiNodedotjs,  color: "#339933" },
    { name: "Express.js", Icon: SiExpress,    color: "#ffffff" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "Supabase",   Icon: SiSupabase,   color: "#3ECF8E" },
    { name: "JWT",        Icon: SiJsonwebtokens, color: "#FB015B" },
  ]},
  { label: "Version Control & Deployment", icon: Package, items: [
    { name: "Git",    Icon: SiGit,    color: "#F05032" },
    { name: "GitHub", Icon: SiGithub, color: "#ffffff" },
    { name: "Vercel", Icon: SiVercel, color: "#ffffff" },
  ]},
  { label: "AI & Automation", icon: Brain, items: [
    { name: "ChatGPT", Icon: TbBrandOpenai, color: "#10A37F" },
    { name: "Claude",  Icon: RiOpenaiFill,  color: "#CC9B7A" },
    { name: "n8n",     Icon: SiN8N,         color: "#EA4B71" },
  ]},
];

const workflowSteps = [
  { label: "Plan",     icon: BookOpen, desc: "Scope & research"  },
  { label: "Design",   icon: Layout,   desc: "UI & architecture" },
  { label: "Develop",  icon: Code2,    desc: "Clean, typed code" },
  { label: "Test",     icon: Zap,      desc: "QA & debugging"   },
  { label: "Deploy",   icon: Globe,    desc: "CI/CD & Vercel"   },
  { label: "Maintain", icon: Workflow, desc: "Iterate & improve" },
];

const learningItems = [
  { label: "Backend Development",  icon: Server   },
  { label: "Software Engineering", icon: Cpu      },
  { label: "PostgreSQL & SQL",     icon: Database },
  { label: "System Design",        icon: Layers   },
  { label: "REST API Design",      icon: Wifi     },
  { label: "Authentication",       icon: Lock     },
];

const sidebarTechStack = [
  { group: "Languages", items: [
    { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
    { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  ]},
  { group: "Backend", items: [
    { name: "Node.js",    Icon: SiNodedotjs,     color: "#339933" },
    { name: "Express.js", Icon: SiExpress,       color: "#ffffff" },
    { name: "JWT",        Icon: SiJsonwebtokens, color: "#FB015B" },
  ]},
  { group: "Database", items: [
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "Supabase",   Icon: SiSupabase,   color: "#3ECF8E" },
  ]},
  { group: "Tools", items: [
    { name: "Git",    Icon: SiGit,    color: "#F05032" },
    { name: "GitHub", Icon: SiGithub, color: "#ffffff" },
    { name: "Vercel", Icon: SiVercel, color: "#ffffff" },
  ]},
  { group: "AI", items: [
    { name: "ChatGPT", Icon: TbBrandOpenai, color: "#10A37F" },
    { name: "Claude",  Icon: RiOpenaiFill,  color: "#CC9B7A" },
  ]},
];

const navItems = [
  { id: "projects", label: "Projects" },
  { id: "stack",    label: "Stack"    },
  { id: "workflow", label: "Workflow" },
  { id: "learning", label: "Learning" },
  { id: "contact",  label: "Contact"  },
];

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const ids = ["hero","projects","stack","workflow","learning","contact"];
    const handleScroll = () => {
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) { setActiveSection(id); break; }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const bg      = dark ? "#080808" : "#f8f8f8";
  const sidebar = dark ? "rgba(10,10,10,0.95)" : "rgba(255,255,255,0.95)";
  const border  = dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)";
  const textPrimary   = dark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.85)";
  const textSecondary = dark ? "rgba(255,255,255,0.2)"  : "rgba(0,0,0,0.35)";
  const textMuted     = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.2)";

  return (
    <div className="min-h-screen font-sans antialiased transition-colors duration-500" style={{ background: bg, color: textPrimary }}>
      <ScrollProgress dark={dark} />
      <div className="flex flex-col lg:flex-row min-h-screen">

        {/* ── SIDEBAR ── */}
        <aside
          className="lg:w-[300px] lg:sticky lg:top-0 lg:h-screen flex-shrink-0 flex flex-col overflow-y-auto transition-colors duration-500"
          style={{ background: sidebar }}
        >
          <div className="flex flex-col p-7 h-full gap-6">

            {/* Theme Toggle */}
            <div className="flex justify-end pt-2">
              <motion.button
                onClick={() => setDark(!dark)}
                className="flex items-center gap-2 text-[10px] font-mono px-3 py-1.5 rounded-full border transition-all"
                style={{
                  borderColor: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
                  color: dark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.4)",
                  background: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div animate={{ rotate: dark ? 0 : 180 }} transition={{ duration: 0.4 }}>
                  {dark ? <Sun size={11} /> : <Moon size={11} />}
                </motion.div>
                {dark ? "Light" : "Dark"}
              </motion.button>
            </div>

            {/* Profile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="relative">
                <div className="w-20 h-20 rounded-full overflow-hidden"
                  style={{ border: "2px solid rgba(220,38,38,0.5)", boxShadow: "0 0 24px rgba(220,38,38,0.15)" }}>
                  <img src="/picture_profile.png" alt="Patrick James" className="w-full h-full object-cover" />
                </div>
                <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2"
                  style={{ borderColor: bg }} />
              </div>

              <div>
                <h1 className="text-sm font-semibold leading-snug tracking-tight" style={{ color: textPrimary }}>
                  Patrick James Z. Villamayor
                </h1>
                <p className="text-[10px] font-mono text-red-500/70 mt-1 tracking-[0.2em] uppercase">
                  Software Developer
                </p>
              </div>

              <div className="flex flex-col gap-1 w-full">
                <div className="flex items-center justify-center gap-1.5 text-[10px]" style={{ color: textSecondary }}>
                  <MapPin size={10} style={{ color: "#DC2626" }} />
                  Angono, Rizal, Philippines
                </div>
                <a href="mailto:patrickjamesvillamayor007@gmail.com"
                  className="flex items-center justify-center gap-1.5 text-[10px] hover:text-red-500 transition-colors truncate"
                  style={{ color: textSecondary }}>
                  <Mail size={10} style={{ color: "#DC2626" }} />
                  patrickjamesvillamayor007@gmail.com
                </a>
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-col gap-1.5">
              <motion.a href="#" download
                className="flex items-center justify-center gap-2 text-[11px] font-medium text-white py-2 rounded-lg"
                style={{ background: "#DC2626" }}
                whileHover={{ scale: 1.02, boxShadow: "0 6px 20px rgba(220,38,38,0.3)" }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={12} /> Download Resume
              </motion.a>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { href: "https://github.com/codebypjj", Icon: SiGithub, label: "GitHub"   },
                  { href: "https://www.linkedin.com/in/patrick-james-villamayor-429960353", Icon: Linkedin, label: "LinkedIn" },
                  { href: "mailto:patrickjamesvillamayor007@gmail.com", Icon: Mail,     label: "Email"    },
                ].map(({ href, Icon, label }) => (
                  <motion.a key={label} href={href}
                    target={label !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer" title={label}
                    className="flex items-center justify-center py-2 rounded-lg transition-all"
                    style={{ border: `1px solid ${border}`, color: textSecondary }}
                    whileHover={{ borderColor: "rgba(220,38,38,0.3)", scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <Icon size={13} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Tech Stack */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-col gap-4">
              <p className="text-[9px] font-mono uppercase tracking-[0.25em]" style={{ color: textMuted }}>Tech Stack</p>
              {sidebarTechStack.map(({ group, items }) => (
                <div key={group}>
                  <p className="text-[9px] font-mono text-red-500/40 uppercase tracking-widest mb-2">{group}</p>
                  <div className="flex flex-wrap gap-2.5">
                    {items.map(({ name, Icon, color }) => (
                      <motion.div key={name} title={name}
                        whileHover={{ scale: 1.2, y: -2 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="cursor-default"
                      >
                        <Icon size={18} color={color} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Socials */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-col gap-2">
              <p className="text-[9px] font-mono uppercase tracking-[0.25em]" style={{ color: textMuted }}>Socials</p>
              {[
                { href: "mailto:patrickjamesvillamayor007@gmail.com", Icon: Mail,     label: "Email",    sub: "patrickjamesvillamayor007@gmail.com" },
                { href: "https://github.com/codebypjj", Icon: SiGithub, label: "GitHub",   sub: "patrickjamesvillamayor" },
                { href: "https://www.linkedin.com/in/patrick-james-villamayor-429960353", Icon: Linkedin, label: "LinkedIn", sub: "Connect with me" },
              ].map(({ href, Icon, label, sub }) => (
                <motion.a key={label} href={href}
                  target={label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 py-2 px-3 rounded-lg transition-all group"
                  style={{ border: `1px solid ${border}`, color: textSecondary }}
                  whileHover={{ borderColor: "rgba(220,38,38,0.2)", x: 3 }}
                >
                  <Icon size={13} style={{ color: "#DC2626" }} />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium group-hover:text-red-500 transition-colors" style={{ color: textSecondary }}>{label}</p>
                    <p className="text-[9px] truncate" style={{ color: textMuted }}>{sub}</p>
                  </div>
                  <ChevronRight size={10} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" style={{ color: "#DC2626" }} />
                </motion.a>
              ))}
            </motion.div>

            {/* Nav */}
            <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="hidden lg:flex flex-col gap-0.5 mt-auto">
              {navItems.map(({ id, label }) => (
                <button key={id} onClick={() => scrollTo(id)}
                  className="flex items-center gap-3 text-[11px] px-3 py-1.5 rounded-lg text-left transition-all"
                  style={{
                    color: activeSection === id ? "#DC2626" : textSecondary,
                    background: activeSection === id ? "rgba(220,38,38,0.06)" : "transparent",
                  }}
                >
                  <span className="w-px h-3 rounded-full transition-all"
                    style={{ background: activeSection === id ? "#DC2626" : border }} />
                  {label}
                </button>
              ))}
            </motion.nav>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="hidden lg:flex items-center gap-2 text-[9px] font-mono text-emerald-500/50 tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open to work
            </motion.div>
          </div>
        </aside>

        {/* ── MAIN ── */}
        <main className="flex-1 px-8 lg:px-16 pb-32">

          {/* HERO */}
          <section id="hero" className="min-h-screen flex flex-col justify-center py-24 relative">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full"
                style={{ background: "radial-gradient(circle, rgba(220,38,38,0.04) 0%, transparent 70%)", transform: "translate(-50%,-50%)" }} />
            </div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="relative z-10 max-w-xl">
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="text-[10px] font-mono text-red-500/50 tracking-[0.3em] uppercase mb-8">
                Portfolio — 2025
              </motion.p>
              <motion.h2 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
                className="font-bold tracking-tight mb-6 leading-[1.05]"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontFamily: "Georgia, serif", color: textPrimary }}>
                Hello,<br />I'm <span style={{ color: "#DC2626" }}>Patrick.</span>
              </motion.h2>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.7 }}
                className="text-sm leading-relaxed mb-10 max-w-sm" style={{ color: textSecondary }}>
                Software Developer focusing on backend development, clean APIs, and AI-assisted software engineering.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
                className="flex flex-wrap gap-3">
                <motion.button onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2 text-xs font-medium text-white px-5 py-2.5 rounded-lg"
                  style={{ background: "#DC2626" }}
                  whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(220,38,38,0.35)" }}
                  whileTap={{ scale: 0.96 }}>
                  View Projects <ArrowRight size={13} />
                </motion.button>
                <motion.button onClick={() => scrollTo("contact")}
                  className="inline-flex items-center gap-2 text-xs font-medium px-5 py-2.5 rounded-lg transition-all"
                  style={{ border: `1px solid ${border}`, color: textSecondary }}
                  whileHover={{ borderColor: "rgba(220,38,38,0.3)", scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}>
                  Contact Me
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}
              className="relative z-10 flex gap-10 mt-20">
              {[
                { value: "5+", label: "Projects" },
                { value: "4+", label: "AI Tools" },
                { value: "10+", label: "Technologies" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-bold" style={{ fontFamily: "Georgia, serif", color: textPrimary }}>{value}</p>
                  <p className="text-[10px] font-mono tracking-widest uppercase mt-1" style={{ color: textMuted }}>{label}</p>
                </div>
              ))}
            </motion.div>
          </section>

          {/* PROJECTS */}
          <Section id="projects">
            <SectionHeader number={1} title="Featured Projects" dark={dark} />
            <div className="grid sm:grid-cols-2 gap-4">
              {projects.map((project, i) => <ProjectCard key={project.id} project={project} index={i} dark={dark} />)}
            </div>
          </Section>

          {/* TECH STACK */}
          <Section id="stack">
            <SectionHeader number={2} title="Tech Stack" dark={dark} />
            <div className="flex flex-col gap-10">
              {techGroups.map(({ label, icon: GroupIcon, items }) => (
                <div key={label}>
                  <div className="flex items-center gap-2 mb-4">
                    <GroupIcon size={11} style={{ color: "#DC2626" }} />
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em]" style={{ color: textSecondary }}>{label}</span>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {items.map(({ name, Icon, color }) => <TechCard key={name} name={name} Icon={Icon} color={color} dark={dark} />)}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* WORKFLOW */}
          <Section id="workflow">
            <SectionHeader number={3} title="Development Workflow" dark={dark} />
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3 relative">
              <div className="hidden md:block absolute top-7 left-0 right-0 h-px"
                style={{ background: "linear-gradient(to right, transparent, rgba(220,38,38,0.15), transparent)" }} />
              {workflowSteps.map(({ label, icon: Icon, desc }, i) => (
                <motion.div key={label}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="flex flex-col items-center text-center gap-3">
                  <motion.div whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(220,38,38,0.2)" }}
                    className="relative w-14 h-14 rounded-xl flex items-center justify-center z-10"
                    style={{ background: dark ? "rgba(10,10,10,0.9)" : "rgba(255,255,255,0.9)", border: "1px solid rgba(220,38,38,0.15)" }}>
                    <Icon size={18} style={{ color: "#DC2626" }} />
                    <span className="absolute -top-2 -right-2 text-[9px] font-mono px-1 rounded"
                      style={{ color: "rgba(220,38,38,0.4)", background: bg }}>0{i+1}</span>
                  </motion.div>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: textSecondary }}>{label}</p>
                    <p className="text-[10px] mt-0.5 leading-tight" style={{ color: textMuted }}>{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>

          {/* LEARNING */}
          <Section id="learning">
            <SectionHeader number={4} title="Currently Learning" dark={dark} />
            <div className="grid sm:grid-cols-2 gap-3">
              {learningItems.map(({ label, icon: Icon }, i) => (
                <motion.div key={label}
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 4, borderColor: "rgba(220,38,38,0.2)" }}
                  className="flex items-center gap-4 p-4 rounded-xl border transition-all group"
                  style={{ background: dark ? "rgba(10,10,10,0.6)" : "rgba(255,255,255,0.8)", borderColor: border }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(220,38,38,0.08)" }}>
                    <Icon size={15} style={{ color: "#DC2626" }} />
                  </div>
                  <p className="text-xs font-medium" style={{ color: textSecondary }}>{label}</p>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight size={12} style={{ color: "#DC2626" }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>

          {/* CONTACT */}
          <Section id="contact">
            <div className="relative rounded-2xl p-12 lg:p-16 overflow-hidden text-center"
              style={{ background: dark ? "rgba(10,10,10,0.8)" : "rgba(255,255,255,0.9)", border: "1px solid rgba(220,38,38,0.1)" }}>
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.06) 0%, transparent 60%)" }} />
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative z-10">
                <p className="text-[10px] font-mono text-red-500/50 tracking-[0.3em] uppercase mb-6">Get in touch</p>
                <h2 className="font-bold mb-4 tracking-tight"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontFamily: "Georgia, serif", color: textPrimary }}>
                  Let's Build Something<br /><span style={{ color: "#DC2626" }}>Together.</span>
                </h2>
                <p className="text-xs max-w-xs mx-auto mb-10 leading-relaxed" style={{ color: textSecondary }}>
                  Open to freelance projects, collaborations, and full-time opportunities.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <motion.a href="mailto:patrickjamesvillamayor007@gmail.com"
                    className="inline-flex items-center gap-2 text-xs font-medium text-white px-6 py-3 rounded-lg"
                    style={{ background: "#DC2626" }}
                    whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(220,38,38,0.35)" }}
                    whileTap={{ scale: 0.96 }}>
                    <Mail size={13} /> Email Me
                  </motion.a>
                  <motion.a href="#" download
                    className="inline-flex items-center gap-2 text-xs font-medium px-6 py-3 rounded-lg transition-colors"
                    style={{ border: `1px solid ${border}`, color: textSecondary }}
                    whileHover={{ borderColor: "rgba(220,38,38,0.3)", scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}>
                    <Download size={13} /> Download Resume
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </Section>

          <footer className="py-10 text-center">
            <p className="text-[10px] font-mono tracking-widest uppercase" style={{ color: textMuted }}>
              © 2025 Patrick James Z. Villamayor
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}