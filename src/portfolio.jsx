import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Mail, Download, Linkedin, Github, MapPin, ArrowRight, Award, ExternalLink,
  Code2, Layout, Server, Database, Plug, Brain, Wrench,
} from "lucide-react";

const RED = "#DC2626";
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
  "Software development",
  "Backend engineering",
  "Web applications",
  "AI integrations",
  "Business workflow automation",
  "Continuous learning",
];

const projects = [
  {
    title: "AI Lead Qualification & Follow-Up System",
    status: "Planned",
    summary: "Capture inbound leads, qualify them with AI, and trigger follow-ups inside GoHighLevel.",
    stack: ["n8n", "GoHighLevel"],
  },
  {
    title: "AI Appointment Booking & No-Show Recovery System",
    status: "Planned",
    summary: "Automate appointment booking and re-engage contacts who miss their appointments.",
    stack: ["n8n", "GoHighLevel"],
  },
  {
    title: "Automated Client Onboarding System",
    status: "Planned",
    summary: "Automate the steps between a signed client and a completed onboarding.",
    stack: ["n8n", "GoHighLevel"],
  },
  {
    title: "AI-Powered Customer Support & Escalation System",
    status: "Planned",
    summary: "Handle support requests with AI and escalate to a human when needed.",
    stack: ["n8n", "GoHighLevel"],
  },
  {
    title: "AI CRM Reactivation & Revenue Intelligence System",
    status: "Planned",
    summary: "Re-engage dormant CRM contacts and surface revenue insights from CRM data.",
    stack: ["n8n", "GoHighLevel"],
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

// TODO: verify names, dates, and credential links before publishing.
const certifications = [
  { name: "AI Automation with n8n", url: "", image: "/certs/n8n.png" },
  { name: "No Code Automation with Make.com", url: "", image: "/certs/make.png" },
  { name: "No Code Automation with Zapier", url: "", image: "/certs/zapier.png" },
  { name: "Prompt Engineering", url: "", image: "/certs/prompt-engineering.png" },
  { name: "HighLevel", url: "", image: "/certs/highlevel.png" },
];

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0%" }}
      className="fixed top-0 left-0 right-0 h-px z-50 bg-gradient-to-r from-red-700 via-red-500 to-red-300"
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

const card = {
  background: "rgba(10,10,10,0.8)",
  border: "1px solid rgba(255,255,255,0.06)",
};

const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.06, duration: 0.5 }}
    whileHover={{ y: -4, borderColor: "rgba(220,38,38,0.35)" }}
    className="rounded-2xl p-6 flex flex-col gap-4"
    style={card}
  >
    <span
      className="self-start text-[9px] font-mono uppercase tracking-widest px-2 py-1 rounded-full border"
      style={{ color: "rgba(248,113,113,0.8)", borderColor: "rgba(220,38,38,0.25)", background: "rgba(220,38,38,0.05)" }}
    >
      {project.status}
    </span>
    <h3 className="text-sm font-semibold text-white/90 leading-snug">{project.title}</h3>
    <p className="text-xs leading-relaxed text-white/40">{project.summary}</p>
    <div className="flex flex-wrap gap-2 mt-auto">
      {project.stack.map((s) => (
        <span key={s} className="text-[10px] font-mono px-2 py-1 rounded-md text-white/50"
          style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
          {s}
        </span>
      ))}
    </div>
  </motion.div>
);

const CertCard = ({ cert, index, hidden }) => {
  const { name, url, image } = cert;
  const href = url.startsWith("https://") ? url : image;
  const cls = "group block w-full rounded-xl overflow-hidden transition-colors";
  const inner = (
    <>
      <div className="aspect-[4/3] w-full overflow-hidden flex items-center justify-center"
        style={{ background: "#0a0a0a" }}>
        {image ? (
          <img src={image} alt={hidden ? "" : `${name} certificate`} loading="lazy"
            className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-500" />
        ) : (
          <Award size={24} style={{ color: RED }} />
        )}
      </div>
      <div className="flex items-center gap-2 p-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-white/70 leading-snug">{name}</p>
          <p className="text-[9px] font-mono text-white/30 mt-0.5">Tara AI Community</p>
        </div>
        {href && (
          <ExternalLink size={11}
            className="ml-auto flex-shrink-0 text-white/30 group-hover:text-red-500 transition-colors" />
        )}
      </div>
    </>
  );
  return (
    <motion.div
      className="cert-item"
      aria-hidden={hidden || undefined}
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
    >
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}
          className={`${cls} hover:border-red-500/30`} style={card}>
          {inner}
        </a>
      ) : (
        <div className={cls} style={card}>{inner}</div>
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
    <div className="min-h-screen font-sans antialiased text-white/80" style={{ background: "#080808" }}>
      <ScrollProgress />
      <div className="flex flex-col lg:flex-row min-h-screen">

        {/* SIDEBAR */}
        <aside className="lg:w-[300px] lg:sticky lg:top-0 lg:h-screen flex-shrink-0 overflow-y-auto"
          style={{ background: "rgba(10,10,10,0.95)" }}>
          <div className="flex flex-col p-7 h-full gap-6">
            <div className="flex flex-col items-center text-center gap-3 pt-4">
              <div className="w-20 h-20 rounded-full overflow-hidden"
                style={{ border: "2px solid rgba(220,38,38,0.5)", boxShadow: "0 0 24px rgba(220,38,38,0.15)" }}>
                <img src="/picture_profile.png" alt="Patrick James Villamayor" className="w-full h-full object-cover" />
              </div>
              <div>
                <h1 className="text-sm font-semibold tracking-tight text-white/90">Patrick James Z. Villamayor</h1>
                <p className="text-[10px] font-mono mt-1 tracking-[0.15em] uppercase" style={{ color: "rgba(220,38,38,0.7)" }}>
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
                    background: activeSection === id ? "rgba(220,38,38,0.06)" : "transparent",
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
        <main className="flex-1 px-8 lg:px-16 pb-24">

          {/* HERO */}
          <section id="hero" className="min-h-screen flex flex-col justify-center py-24">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="max-w-2xl">
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase mb-8" style={{ color: "rgba(220,38,38,0.6)" }}>
                Portfolio — {new Date().getFullYear()}
              </p>
              <h2 className="font-bold tracking-tight mb-6 leading-[1.05] text-white/90"
                style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontFamily: "Georgia, serif" }}>
                Software Developer &amp;<br />
                <span style={{ color: RED }}>AI Automation Specialist</span>
              </h2>
              <p className="text-sm leading-relaxed mb-10 max-w-md text-white/40">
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
              <p className="text-sm leading-relaxed text-white/50">
                I&apos;m a software developer based in the Philippines who builds on both sides of the stack and
                connects the pieces with automation. I work on web applications and backend systems, and I use
                AI integrations and workflow tools to turn repetitive business processes into reliable automated ones.
              </p>
              <p className="text-sm leading-relaxed text-white/50">
                I learn by building: I pick a real problem, ship a working version, and improve it from there.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {aboutPoints.map((p) => (
                  <span key={p} className="text-[11px] px-3 py-1.5 rounded-full text-white/50"
                    style={{ border: "1px solid rgba(220,38,38,0.2)", background: "rgba(220,38,38,0.04)" }}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </Section>

          {/* PROJECTS */}
          <Section id="projects" number={2} title="Projects">
            <p className="text-xs text-white/40 mb-8 max-w-lg leading-relaxed">
              I&apos;m currently building a new set of n8n + GoHighLevel automation projects. Each one gets a full
              case study here once the build and its evidence are ready.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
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
            <div className="marquee overflow-hidden py-3"
              style={{
                maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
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
            <div className="rounded-2xl p-10 text-center" style={{ ...card, border: "1px solid rgba(220,38,38,0.12)" }}>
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
