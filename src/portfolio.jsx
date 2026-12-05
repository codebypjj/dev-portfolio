import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Mail, Download, Linkedin, Github, MapPin, ArrowRight, Award, Check, X, ChevronLeft, ChevronRight,
  Code2, Layout, Server, Database, Plug, Brain, Wrench,
} from "lucide-react";

const RED = "#DC143C";
const EMAIL = "patrickjamesvillamayor007@gmail.com";
const GITHUB = "https://github.com/codebypjj";
const LINKEDIN = "https://www.linkedin.com/in/patrick-james-villamayor-429960353";
const RESUME = "/resume.pdf"; // put your PDF at public/resume.pdf

const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const aboutPoints = [
  "Software development", "Backend engineering", "Web applications",
  "AI integrations", "Business workflow automation", "Continuous learning",
];

// All five are planned builds. Edit the text to match your real plan.
// When a project is built, set status to "In Progress" or "Completed", add an image path,
// and add gallery: ["/projects/x/1.png", ...] to enable the click-to-view screenshot viewer.
const projects = [
  {
    title: "AI Lead Qualification & Follow-Up System",
    status: "Planned", image: "",
    summary: "Capture inbound leads, qualify them with AI, and trigger follow-ups inside GoHighLevel.",
    problem: "New leads often wait too long for a response, and sales teams spend time deciding which ones are worth chasing.",
    solution: "Capture leads, qualify them with AI, and trigger the right follow-up sequence in GoHighLevel.",
    features: ["Lead capture", "AI-assisted qualification", "Automated follow-up sequences", "CRM pipeline updates"],
    stack: ["n8n", "GoHighLevel"],
    workflow: ["New Lead", "AI Qualification", "CRM Update", "Follow-Up"],
  },
  {
    title: "AI Appointment Booking & No-Show Recovery System",
    status: "Planned", image: "",
    summary: "Automate appointment booking and re-engage contacts who miss their appointments.",
    problem: "Missed appointments cost time and revenue, and manual reminders are easy to forget.",
    solution: "Automate booking and reminders, then re-engage contacts who miss their appointment.",
    features: ["Automated booking", "Reminder messages", "No-show detection", "Reschedule follow-up"],
    stack: ["n8n", "GoHighLevel"],
    workflow: ["Booking", "Reminder", "Attendance Check", "No-Show Recovery"],
  },
  {
    title: "Automated Client Onboarding System",
    status: "Planned", image: "",
    summary: "Automate the steps between a signed client and a completed onboarding.",
    problem: "Onboarding a new client involves many repetitive steps that are easy to miss.",
    solution: "Automate the path from signed client to completed onboarding.",
    features: ["Welcome sequence", "Task and checklist creation", "Document collection", "Status notifications"],
    stack: ["n8n", "GoHighLevel"],
    workflow: ["Client Signed", "Welcome", "Tasks Created", "Onboarding Complete"],
  },
  {
    title: "AI-Powered Customer Support & Escalation System",
    status: "Planned", image: "",
    summary: "Handle support requests with AI and escalate to a human when needed.",
    problem: "Support teams lose time on routine requests while urgent issues wait in the same queue.",
    solution: "Handle routine requests with AI and escalate urgent or complex ones to a human.",
    features: ["AI request classification", "Suggested replies", "Human escalation", "Ticket tracking"],
    stack: ["n8n", "GoHighLevel"],
    workflow: ["Request", "AI Classification", "Reply or Escalate", "Ticket Update"],
  },
  {
    title: "AI CRM Reactivation & Revenue Intelligence System",
    status: "Planned", image: "",
    summary: "Re-engage dormant CRM contacts and surface revenue insights from CRM data.",
    problem: "Dormant CRM contacts are rarely followed up, and revenue insights are scattered across the data.",
    solution: "Re-engage inactive contacts and surface revenue insights from CRM data.",
    features: ["Inactive contact detection", "Re-engagement campaigns", "Revenue summaries", "Reporting"],
    stack: ["n8n", "GoHighLevel"],
    workflow: ["CRM Data", "Segment Inactive", "Re-engage", "Revenue Report"],
  },
];

const skillGroups = [
  { label: "Programming Languages", icon: Code2, items: ["JavaScript", "Python"] },
  { label: "Frontend Development", icon: Layout, items: ["HTML & CSS", "React", "Vite", "Tailwind CSS"] },
  { label: "Backend Development", icon: Server, items: ["FastAPI", "REST APIs", "Authentication"] },
  { label: "Databases", icon: Database, items: ["PostgreSQL", "Supabase"] },
  { label: "APIs & Integrations", icon: Plug, items: ["API integrations"] },
  { label: "AI & Automation", icon: Brain, items: ["n8n", "Make.com", "Zapier", "GoHighLevel", "AI agents", "RAG workflows"] },
  { label: "Developer Tools", icon: Wrench, items: ["Git", "GitHub", "Vercel"] },
];

// Links and dates come from your old portfolio. Re-check each one before deploying.
const certifications = [
  {
    name: "AI Automation with n8n", date: "Feb 10, 2026", image: "/certs/n8n.png",
    url: "https://my-certificates.com/certificates/698acaa7b34e429290daa9d8"
  },
  {
    name: "No Code Automation with Make.com", date: "Feb 5, 2026", image: "/certs/make.png",
    url: "https://my-certificates.com/certificates/69848933b34e429290d7bbea"
  },
  {
    name: "No Code Automation with Zapier", date: "Feb 3, 2026", image: "/certs/zapier.png",
    url: "https://my-certificates.com/certificates/698182a4d99ce93dffc6dde5"
  },
  {
    name: "Prompt Engineering", date: "Feb 6, 2026", image: "/certs/prompt-engineering.png",
    url: "https://my-certificates.com/certificates/6985884e7664f5c881903d29"
  },
  {
    name: "HighLevel", date: "Aug 29, 2026", image: "/certs/highlevel.png",
    url: "https://my-certificates.com/certificates/6a9279b18150820c04c63264"
  },
];

const card = {
  background: "rgba(10,10,10,0.8)",
  border: "1px solid rgba(255,255,255,0.08)",
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0%" }}
      className="fixed top-0 left-0 right-0 h-px z-50 bg-gradient-to-r from-red-800 via-red-600 to-red-400"
    />
  );
};

const Section = ({ id, number, title, children }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    className="py-20"
  >
    <div className="flex items-center gap-4 mb-10">
      <span className="text-xs font-mono tracking-[0.25em]" style={{ color: RED }}>
        {String(number).padStart(2, "0")}
      </span>
      <div className="w-6 h-px" style={{ background: RED }} />
      <h2 className="text-xl font-semibold tracking-tight text-white">{title}</h2>
    </div>
    {children}
  </motion.section>
);

const Chip = ({ children }) => (
  <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg text-white/70"
    style={{ background: "rgba(220,20,60,0.12)", border: "1px solid rgba(220,20,60,0.3)" }}>
    {children}
  </span>
);

const GalleryModal = ({ images, title, onClose }) => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((n) => (n + 1) % images.length);
      if (e.key === "ArrowLeft") setI((n) => (n - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [images.length, onClose]);

  const arrow = "absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-white bg-white/15 hover:bg-white/25 transition-colors";

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`${title} screenshots`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
      onClick={onClose}>
      <button autoFocus aria-label="Close gallery" onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-white/80 hover:text-white">
        <X size={26} />
      </button>
      {images.length > 1 && (
        <>
          <button aria-label="Previous image" className={`${arrow} left-3 md:left-8`}
            onClick={(e) => { e.stopPropagation(); setI((n) => (n - 1 + images.length) % images.length); }}>
            <ChevronLeft size={22} />
          </button>
          <button aria-label="Next image" className={`${arrow} right-3 md:right-8`}
            onClick={(e) => { e.stopPropagation(); setI((n) => (n + 1) % images.length); }}>
            <ChevronRight size={22} />
          </button>
        </>
      )}
      <img src={images[i]} alt={`${title} screenshot ${i + 1} of ${images.length}`}
        className="max-w-[90%] max-h-[85vh] rounded-2xl"
        style={{ border: "1px solid rgba(255,255,255,0.12)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
        onClick={(e) => e.stopPropagation()} />
      <p className="absolute bottom-4 text-[11px] font-mono text-white/40">{i + 1} / {images.length}</p>
    </div>,
    document.body
  );
};

const ProjectCase = ({ project, index }) => {
  const [open, setOpen] = useState(false);
  const reverse = index % 2 === 1;
  const hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;
  const cover = project.image || (hasGallery ? project.gallery[0] : "");
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
    >
      <div className={reverse ? "lg:order-2" : ""}>
        <div
          className={`relative w-full aspect-video rounded-2xl overflow-hidden flex items-center justify-center ${hasGallery ? "cursor-pointer hover:border-red-500/40 transition-colors" : ""}`}
          {...(hasGallery ? {
            role: "button", tabIndex: 0, "aria-label": `View ${project.title} screenshots`,
            onClick: () => setOpen(true),
            onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(true); } },
          } : {})}
          style={{ ...card, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)" }}>
          {cover ? (
            <img src={cover} alt={project.title} className="w-full h-full object-contain" />
          ) : (
            <div className="text-center">
              <p className="font-bold leading-none" style={{ fontSize: "5rem", color: "rgba(220,20,60,0.15)", fontFamily: "Georgia, serif" }}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/30 mt-3">
                Screenshots when built
              </p>
            </div>
          )}
        </div>
        {hasGallery && (
          <p className="mt-3 text-center text-xs text-white/40">Click image to view all</p>
        )}
      </div>

      <div>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-mono tracking-[0.1em]" style={{ color: "#B01030" }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-1 rounded-full border"
            style={{ color: "rgba(248,113,113,0.85)", borderColor: "rgba(220,20,60,0.3)", background: "rgba(220,20,60,0.06)" }}>
            {project.status}
          </span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-white/90 mb-3 leading-tight">{project.title}</h3>
        <p className="text-sm leading-relaxed text-white/45 mb-6">{project.summary}</p>

        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {[["Problem", project.problem], ["Solution", project.solution]].map(([label, text]) => (
            <div key={label} className="rounded-xl p-4" style={card}>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] mb-2" style={{ color: "#B01030" }}>{label}</h4>
              <p className="text-xs leading-relaxed text-white/50">{text}</p>
            </div>
          ))}
        </div>

        <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/80 mb-3">Planned Scope</h4>
        <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2 mb-6">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs text-white/50">
              <Check size={13} className="mt-0.5 flex-shrink-0" style={{ color: "#B01030" }} /> {f}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.stack.map((s) => <Chip key={s}>{s}</Chip>)}
        </div>

        <div className="flex flex-wrap items-center gap-2 p-4 rounded-xl"
          style={{ background: "#0a0a0a", border: "1px dashed rgba(255,255,255,0.12)" }}>
          {project.workflow.map((step, i) => (
            <span key={step} className="flex items-center gap-2">
              <span className="wf-step text-[11px] font-medium px-3 py-1.5 rounded-lg whitespace-nowrap"
                style={{ background: "#151515", border: "1px solid rgba(255,255,255,0.08)", animationDelay: `${i * 1.2}s` }}>
                {step}
              </span>
              {i < project.workflow.length - 1 && (
                <span className="font-mono font-bold" style={{ color: "#B01030" }}>→</span>
              )}
            </span>
          ))}
        </div>
      </div>
      {open && <GalleryModal images={project.gallery} title={project.title} onClose={() => setOpen(false)} />}
    </motion.article>
  );
};

const CertCard = ({ cert, index, hidden }) => {
  const { name, url, image, date } = cert;
  const href = url.startsWith("https://") ? url : image;
  const inner = (
    <>
      <div className="cert-preview">
        {image ? (
          <img src={image} alt={hidden ? "" : `${name} certificate`} loading="lazy" />
        ) : (
          <Award size={28} style={{ color: RED }} />
        )}
      </div>
      <div className="cert-info">
        {date && <span className="cert-date">{date}</span>}
        <h3>{name}</h3>
        <p>Tara AI Community</p>
      </div>
    </>
  );
  return (
    <motion.div
      className="cert-item"
      aria-hidden={hidden || undefined}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: index * 0.6 }}
    >
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} className="cert-card">
          {inner}
        </a>
      ) : (
        <div className="cert-card">{inner}</div>
      )}
    </motion.div>
  );
};

const socials = [
  { href: GITHUB, Icon: Github, label: "GitHub" },
  { href: LINKEDIN, Icon: Linkedin, label: "LinkedIn" },
  { href: `mailto:${EMAIL}`, Icon: Mail, label: "Email" },
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      for (const { id } of [...navItems].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen font-sans antialiased text-white/80" style={{ background: "#050505" }}>
      <ScrollProgress />
      <div className="flex flex-col lg:flex-row min-h-screen">

        {/* SIDEBAR */}
        <aside className="lg:w-[300px] lg:sticky lg:top-0 lg:h-screen flex-shrink-0 overflow-y-auto"
          style={{ background: "rgba(10,10,10,0.95)" }}>
          <div className="flex flex-col p-7 h-full gap-6">
            <div className="flex flex-col items-center text-center gap-3 pt-4">
              <div className="w-20 h-20 rounded-full overflow-hidden"
                style={{ border: "2px solid rgba(220,20,60,0.6)", boxShadow: "0 0 24px rgba(220,20,60,0.2)" }}>
                <img src="/picture_profile.png" alt="Patrick James Villamayor" className="w-full h-full object-cover" />
              </div>
              <div>
                <h1 className="text-sm font-semibold tracking-tight text-white/90">Patrick James Z. Villamayor</h1>
                <p className="text-[10px] font-mono mt-1 tracking-[0.15em] uppercase" style={{ color: "rgba(220,20,60,0.8)" }}>
                  Software Developer &amp; AI Automation Specialist
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-white/30">
                <MapPin size={10} style={{ color: RED }} /> Angono, Rizal, Philippines
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a href={RESUME} download
                className="flex items-center justify-center gap-2 text-[11px] font-medium text-white py-2 rounded-lg"
                style={{ background: RED }}>
                <Download size={12} /> Download Resume
              </a>
              <div className="grid grid-cols-3 gap-2">
                {socials.map(({ href, Icon, label }) => (
                  <a key={label} href={href} title={label} aria-label={label}
                    target={label === "Email" ? undefined : "_blank"} rel="noopener noreferrer"
                    className="flex items-center justify-center py-2 rounded-lg text-white/30 hover:text-red-500 transition-colors"
                    style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            <nav className="hidden lg:flex flex-col gap-0.5 mt-auto">
              {navItems.map(({ id, label }) => (
                <button key={id} onClick={() => scrollTo(id)}
                  className="flex items-center gap-3 text-[11px] px-3 py-1.5 rounded-lg text-left transition-all"
                  style={{
                    color: activeSection === id ? RED : "rgba(255,255,255,0.3)",
                    background: activeSection === id ? "rgba(220,20,60,0.06)" : "transparent",
                  }}>
                  <span className="w-px h-3 rounded-full"
                    style={{ background: activeSection === id ? RED : "rgba(255,255,255,0.08)" }} />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1 min-w-0 px-8 lg:px-16 pb-24">

          {/* HERO */}
          <section id="hero" className="min-h-screen flex flex-col justify-center py-24">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="max-w-2xl">
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase mb-8" style={{ color: "rgba(220,20,60,0.7)" }}>
                Portfolio — {new Date().getFullYear()}
              </p>
              <h2 className="font-bold tracking-tight mb-6 leading-[1.05] text-white/90"
                style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontFamily: "Georgia, serif" }}>
                Software Developer &amp;<br />
                <span style={{ color: RED }}>AI Automation Specialist</span>
              </h2>
              <p className="text-sm leading-relaxed mb-10 max-w-md text-white/45">
                Building software and intelligent automation that solve real-world problems.
              </p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2 text-xs font-medium text-white px-5 py-2.5 rounded-lg"
                  style={{ background: RED }}>
                  View Projects <ArrowRight size={13} />
                </button>
                <a href={RESUME} download
                  className="inline-flex items-center gap-2 text-xs font-medium px-5 py-2.5 rounded-lg text-white/50 hover:text-white transition-colors"
                  style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                  <Download size={13} /> Download Resume
                </a>
              </div>
            </motion.div>
          </section>

          {/* ABOUT */}
          <Section id="about" number={1} title="About">
            <div className="max-w-2xl flex flex-col gap-5">
              <p className="text-sm leading-relaxed text-white/55">
                I&apos;m a software developer based in the Philippines who builds on both sides of the stack and
                connects the pieces with automation. I work on web applications and backend systems, and I use
                AI integrations and workflow tools to turn repetitive business processes into reliable automated ones.
              </p>
              <p className="text-sm leading-relaxed text-white/55">
                I learn by building: I pick a real problem, ship a working version, and improve it from there.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {aboutPoints.map((p) => (
                  <span key={p} className="text-[11px] px-3 py-1.5 rounded-full text-white/55"
                    style={{ border: "1px solid rgba(220,20,60,0.22)", background: "rgba(220,20,60,0.05)" }}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </Section>

          {/* PROJECTS */}
          <Section id="projects" number={2} title="Projects">
            <p className="text-xs text-white/40 mb-12 max-w-lg leading-relaxed">
              I&apos;m currently planning a new set of n8n + GoHighLevel automation projects. Each one becomes a
              full case study here once the build and its evidence are ready.
            </p>
            <div className="flex flex-col gap-20">
              {projects.map((p, i) => <ProjectCase key={p.title} project={p} index={i} />)}
            </div>
          </Section>

          {/* SKILLS */}
          <Section id="skills" number={3} title="Skills">
            <div className="grid sm:grid-cols-2 gap-4">
              {skillGroups.map(({ label, icon: GroupIcon, items }) => (
                <div key={label} className="rounded-xl p-5" style={card}>
                  <div className="flex items-center gap-2 mb-4">
                    <GroupIcon size={13} style={{ color: RED }} />
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">{label}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item} className="text-[11px] px-2.5 py-1 rounded-md text-white/60"
                        style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* CERTIFICATIONS */}
          <Section id="certifications" number={4} title="Certifications">
            <div className="marquee"
              style={{
                maskImage: "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
              }}>
              <div className="marquee-track">
                {[false, true].map((hidden) => (
                  <div key={hidden ? "b" : "a"} className="marquee-half">
                    {certifications.map((cert, i) => (
                      <CertCard key={cert.name} cert={cert} index={i} hidden={hidden} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* CONTACT */}
          <Section id="contact" number={5} title="Contact">
            <div className="rounded-2xl p-10 text-center"
              style={{
                background: "radial-gradient(circle at 20% 0%, rgba(220,20,60,0.16), transparent 50%), #101010",
                border: "1px solid rgba(255,255,255,0.12)",
              }}>
              <h3 className="font-bold mb-3 text-white/90"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontFamily: "Georgia, serif" }}>
                Let&apos;s build something <span style={{ color: RED }}>together.</span>
              </h3>
              <p className="text-xs max-w-sm mx-auto mb-8 leading-relaxed text-white/40">
                Open to freelance projects, collaborations, and full-time opportunities.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {socials.map(({ href, Icon, label }) => (
                  <a key={label} href={href}
                    target={label === "Email" ? undefined : "_blank"} rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium px-5 py-2.5 rounded-lg transition-colors"
                    style={label === "Email"
                      ? { background: RED, color: "#fff" }
                      : { border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}>
                    <Icon size={13} /> {label}
                  </a>
                ))}
              </div>
            </div>
          </Section>

          <footer className="py-10 text-center">
            <p className="text-[10px] font-mono tracking-widest uppercase text-white/20">
              © {new Date().getFullYear()} Patrick James Z. Villamayor
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
