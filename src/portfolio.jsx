
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Mail, Download, Linkedin, Github, MapPin, ArrowRight, Award, Check,
  ExternalLink, X, ChevronLeft, ChevronRight, Code2, Layout, Server,
  Database, Plug, Brain, Wrench, Bot, Workflow, Search, Webhook, Lock,
} from "lucide-react";
import {
  SiJavascript, SiPython, SiHtml5, SiReact, SiVite, SiTailwindcss,
  SiFastapi, SiPostgresql, SiSupabase, SiN8N, SiZapier, SiMake,
  SiGit, SiGithub, SiVercel,
} from "react-icons/si";

const RED = "#DC143C";
const EMAIL = "patrickjamesvillamayor007@gmail.com";
const GITHUB = "https://github.com/codebypjj";
const LINKEDIN = "https://www.linkedin.com/in/patrick-james-villamayor-429960353";
const RESUME = "/resume.pdf";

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


// WEBSITE DEVELOPMENT PROJECTS
const websiteProjects = [
  {
    title: "Beauty Salon Website",
    category: "Website Development",

    // ADD YOUR WEBSITE COVER IMAGE PATH HERE
    // Example: "/projects/beauty-salon/cover.png"
    image: "",

    // ADD YOUR DEPLOYED WEBSITE URL HERE
    // Example: "https://your-beauty-salon.vercel.app"
    demo: "",

    gallery: [],
    summary:
      "A website designed to establish a polished digital presence for a beauty salon, presenting its brand and services through a dedicated online experience.",
    problem:
      "Beauty salons need an appealing online presence where potential customers can discover the business and explore what it offers.",
    solution:
      "A React-based website with a visual direction centered around the salon's identity and customer experience.",
    scopeLabel: "Project Highlights",
    features: [
      "Beauty salon business presentation",
      "Service-focused content",
      "Brand-oriented visual design",
      "Responsive website experience",
    ],
    stack: ["React"],
    workflow: [
      "Business Concept",
      "UI Design",
      "React Development",
      "Refinement",
    ],
  },
  {
    title: "Coffee Shop Website",
    category: "Website Development",

    // ADD YOUR WEBSITE COVER IMAGE PATH HERE
    image: "",

    // ADD YOUR DEPLOYED WEBSITE URL HERE
    demo: "",

    gallery: [],
    summary:
      "A website created for a coffee shop, bringing its brand identity and offerings together in a dedicated digital experience.",
    problem:
      "Coffee shops need a memorable online presence that communicates their identity and makes their offerings easy to explore.",
    solution:
      "A React-based website designed around the coffee shop's visual identity and customer-facing experience.",
    scopeLabel: "Project Highlights",
    features: [
      "Coffee shop business presentation",
      "Product and offering presentation",
      "Brand-oriented visual design",
      "Responsive website experience",
    ],
    stack: ["React"],
    workflow: [
      "Business Concept",
      "UI Design",
      "React Development",
      "Refinement",
    ],
  },
  {
    title: "Restaurant Website",
    category: "Website Development",

    // ADD YOUR WEBSITE COVER IMAGE PATH HERE
    image: "",

    // ADD YOUR DEPLOYED WEBSITE URL HERE
    demo: "",

    gallery: [],
    summary:
      "A restaurant website designed to showcase the business, communicate its identity, and give visitors a dedicated place to explore its offerings.",
    problem:
      "Restaurants benefit from a professional online presence where customers can discover the business and its food offerings.",
    solution:
      "A React-based website focused on presenting the restaurant's identity and creating an engaging browsing experience.",
    scopeLabel: "Project Highlights",
    features: [
      "Restaurant business presentation",
      "Food and offering presentation",
      "Brand-oriented visual design",
      "Responsive website experience",
    ],
    stack: ["React"],
    workflow: [
      "Business Concept",
      "UI Design",
      "React Development",
      "Refinement",
    ],
  },
  {
    title: "Construction Company Website",
    category: "Website Development",

    // ADD YOUR WEBSITE COVER IMAGE PATH HERE
    image: "",

    // ADD YOUR DEPLOYED WEBSITE URL HERE
    demo: "",

    gallery: [],
    summary:
      "A professional website designed for a construction company, presenting its business and services through a structured digital experience.",
    problem:
      "Construction companies need a clear and professional way to introduce their business and communicate their services to potential customers.",
    solution:
      "A React-based website designed to communicate the company's identity and present its business online.",
    scopeLabel: "Project Highlights",
    features: [
      "Construction business presentation",
      "Company and service information",
      "Brand-oriented visual design",
      "Responsive website experience",
    ],
    stack: ["React"],
    workflow: [
      "Business Concept",
      "UI Design",
      "React Development",
      "Refinement",
    ],
  },
];



// AI & BUSINESS AUTOMATION PROJECTS
const automationProjects = [
  {
    title: "AI Lead Qualification & Follow-Up System",
    category: "AI Automation",

    // ADD YOUR MAIN COVER IMAGE HERE
    // Example: "/projects/lead-qualification/cover.png"
    image: "",

    // ADD YOUR ADDITIONAL SCREENSHOTS HERE
    // Example: [
    //   "/projects/lead-qualification/workflow.png",
    //   "/projects/lead-qualification/crm.png",
    //   "/projects/lead-qualification/results.png",
    // ]
    gallery: [],

    summary:
      "Capture inbound leads, qualify them with AI, and trigger follow-ups inside GoHighLevel.",
    problem:
      "New leads often wait too long for a response, and sales teams spend time deciding which ones are worth chasing.",
    solution:
      "Capture leads, qualify them with AI, and trigger the right follow-up sequence in GoHighLevel.",
    scopeLabel: "Key Components",
    features: [
      "Lead capture",
      "AI-assisted qualification",
      "Automated follow-up sequences",
      "CRM pipeline updates",
    ],
    stack: ["n8n", "GoHighLevel"],
    workflow: [
      "New Lead",
      "AI Qualification",
      "CRM Update",
      "Follow-Up",
    ],
  },
  {
    title: "AI Appointment Booking & No-Show Recovery System",
    category: "AI Automation",
    image: "",

    // ADD YOUR SCREENSHOTS HERE
    gallery: [],

    summary:
      "Automate appointment booking and re-engage contacts who miss their appointments.",
    problem:
      "Missed appointments cost time and revenue, and manual reminders are easy to forget.",
    solution:
      "Automate booking and reminders, then re-engage contacts who miss their appointment.",
    scopeLabel: "Key Components",
    features: [
      "Automated booking",
      "Reminder messages",
      "No-show detection",
      "Reschedule follow-up",
    ],
    stack: ["n8n", "GoHighLevel"],
    workflow: [
      "Booking",
      "Reminder",
      "Attendance Check",
      "No-Show Recovery",
    ],
  },
  {
    title: "Automated Client Onboarding System",
    category: "AI Automation",
    image: "",

    // ADD YOUR SCREENSHOTS HERE
    gallery: [],

    summary:
      "Automate the steps between a signed client and a completed onboarding.",
    problem:
      "Onboarding a new client involves many repetitive steps that are easy to miss.",
    solution:
      "Automate the path from signed client to completed onboarding.",
    scopeLabel: "Key Components",
    features: [
      "Welcome sequence",
      "Task and checklist creation",
      "Document collection",
      "Status notifications",
    ],
    stack: ["n8n", "GoHighLevel"],
    workflow: [
      "Client Signed",
      "Welcome",
      "Tasks Created",
      "Onboarding Complete",
    ],
  },
  {
    title: "AI-Powered Customer Support & Escalation System",
    category: "AI Automation",
    image: "",

    // ADD YOUR SCREENSHOTS HERE
    gallery: [],

    summary:
      "Handle support requests with AI and escalate to a human when needed.",
    problem:
      "Support teams lose time on routine requests while urgent issues wait in the same queue.",
    solution:
      "Handle routine requests with AI and escalate urgent or complex ones to a human.",
    scopeLabel: "Key Components",
    features: [
      "AI request classification",
      "Suggested replies",
      "Human escalation",
      "Ticket tracking",
    ],
    stack: ["n8n", "GoHighLevel"],
    workflow: [
      "Request",
      "AI Classification",
      "Reply or Escalate",
      "Ticket Update",
    ],
  },
  {
    title: "AI CRM Reactivation & Revenue Intelligence System",
    category: "AI Automation",
    image: "",

    // ADD YOUR SCREENSHOTS HERE
    gallery: [],

    summary:
      "Re-engage dormant CRM contacts and surface revenue insights from CRM data.",
    problem:
      "Dormant CRM contacts are rarely followed up, and revenue insights are scattered across the data.",
    solution:
      "Re-engage inactive contacts and surface revenue insights from CRM data.",
    scopeLabel: "Key Components",
    features: [
      "Inactive contact detection",
      "Re-engagement campaigns",
      "Revenue summaries",
      "Reporting",
    ],
    stack: ["n8n", "GoHighLevel"],
    workflow: [
      "CRM Data",
      "Segment Inactive",
      "Re-engage",
      "Revenue Report",
    ],
  },
];


const skillGroups = [
  {
    label: "Programming Languages",
    icon: Code2,
    items: [
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
    ],
  },
  {
    label: "Frontend Development",
    icon: Layout,
    items: [
      { name: "HTML & CSS", Icon: SiHtml5, color: "#E34F26" },
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Vite", Icon: SiVite, color: "#A78BFA" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    label: "Backend Development",
    icon: Server,
    items: [
      { name: "FastAPI", Icon: SiFastapi, color: "#05998B" },
      { name: "REST APIs", Icon: Webhook, color: RED },
      { name: "Authentication", Icon: Lock, color: RED },
    ],
  },
  {
    label: "Databases",
    icon: Database,
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "Supabase", Icon: SiSupabase, color: "#3ECF8E" },
    ],
  },
  {
    label: "APIs & Integrations",
    icon: Plug,
    items: [
      { name: "API integrations", Icon: Plug, color: RED },
    ],
  },
  {
    label: "AI & Automation",
    icon: Brain,
    items: [
      { name: "n8n", Icon: SiN8N, color: "#EA4B71" },
      { name: "Make.com", Icon: SiMake, color: "#A78BFA" },
      { name: "Zapier", Icon: SiZapier, color: "#FF4F00" },
      { name: "GoHighLevel", Icon: Workflow, color: RED },
      { name: "AI agents", Icon: Bot, color: RED },
      { name: "RAG workflows", Icon: Search, color: RED },
    ],
  },
  {
    label: "Developer Tools",
    icon: Wrench,
    items: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#ffffff" },
      { name: "Vercel", Icon: SiVercel, color: "#ffffff" },
    ],
  },
];

const certifications = [
  {
    name: "AI Automation with n8n",
    date: "Feb 10, 2026",
    image: "/certs/n8n.png",
    url: "https://my-certificates.com/certificates/698acaa7b34e429290daa9d8",
  },
  {
    name: "No Code Automation with Make.com",
    date: "Feb 5, 2026",
    image: "/certs/make.png",
    url: "https://my-certificates.com/certificates/69848933b34e429290d7bbea",
  },
  {
    name: "No Code Automation with Zapier",
    date: "Feb 3, 2026",
    image: "/certs/zapier.png",
    url: "https://my-certificates.com/certificates/698182a4d99ce93dffc6dde5",
  },
  {
    name: "Prompt Engineering",
    date: "Feb 6, 2026",
    image: "/certs/prompt-engineering.png",
    url: "https://my-certificates.com/certificates/6985884e7664f5c881903d29",
  },
  {
    name: "HighLevel",
    date: "Aug 29, 2026",
    image: "/certs/highlevel.png",
    url: "https://my-certificates.com/certificates/6a9279b18150820c04c63264",
  },
];

const card = {
  background: "rgba(10,10,10,0.8)",
  border: "1px solid rgba(255,255,255,0.08)",
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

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
      <h2 className="text-xl font-semibold tracking-tight text-white">
        {title}
      </h2>
    </div>
    {children}
  </motion.section>
);

const Chip = ({ children }) => (
  <span
    className="text-[11px] font-mono px-2.5 py-1 rounded-lg text-white/70"
    style={{
      background: "rgba(220,20,60,0.12)",
      border: "1px solid rgba(220,20,60,0.3)",
    }}
  >
    {children}
  </span>
);

const GalleryModal = ({ images, title, onClose }) => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setI((n) => (n + 1) % images.length);
      }
      if (e.key === "ArrowLeft") {
        setI((n) => (n - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [images.length, onClose]);

  const arrow =
    "absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-white bg-white/15 hover:bg-white/25 transition-colors";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshots`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
      onClick={onClose}
    >
      <button
        autoFocus
        aria-label="Close gallery"
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-white/80 hover:text-white"
      >
        <X size={26} />
      </button>

      {images.length > 1 && (
        <>
          <button
            aria-label="Previous image"
            className={`${arrow} left-3 md:left-8`}
            onClick={(e) => {
              e.stopPropagation();
              setI((n) => (n - 1 + images.length) % images.length);
            }}
          >
            <ChevronLeft size={22} />
          </button>

          <button
            aria-label="Next image"
            className={`${arrow} right-3 md:right-8`}
            onClick={(e) => {
              e.stopPropagation();
              setI((n) => (n + 1) % images.length);
            }}
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      <img
        src={images[i]}
        alt={`${title} screenshot ${i + 1} of ${images.length}`}
        className="max-w-[90%] max-h-[85vh] rounded-2xl"
        style={{
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
        onClick={(e) => e.stopPropagation()}
      />

      <p className="absolute bottom-4 text-[11px] font-mono text-white/40">
        {i + 1} / {images.length}
      </p>
    </div>,
    document.body
  );
};

// Shared case-study layout for website and automation projects.

const ProjectCase = ({ project, index }) => {
  const [open, setOpen] = useState(false);

  const reverse = index % 2 === 1;

  const hasGallery =
    Array.isArray(project.gallery) && project.gallery.length > 0;

  const isWebsite = project.category === "Website Development";

  const canOpen = isWebsite
    ? Boolean(project.demo)
    : hasGallery;

  const cover = project.image || (hasGallery ? project.gallery[0] : "");

  const imageContent = (
    <>
      {cover ? (
        <img
          src={cover}
          alt={`${project.title} preview`}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.035]"
          loading="lazy"
        />
      ) : (
        <div className="text-center px-6">
          <p
            className="font-bold leading-none"
            style={{
              fontSize: "5rem",
              color: "rgba(220,20,60,0.15)",
              fontFamily: "Georgia, serif",
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </p>

          <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/30 mt-3">
            {isWebsite ? "Website preview" : "Workflow preview"}
          </p>
        </div>
      )}

      {canOpen && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/65 transition-all duration-300">
          <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 text-white text-xs font-semibold opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            {isWebsite ? (
              <>
                View Website <ExternalLink size={14} />
              </>
            ) : (
              <>
                View Gallery <ArrowRight size={14} />
              </>
            )}
          </span>
        </div>
      )}
    </>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
    >
      <div className={reverse ? "lg:order-2" : ""}>
        {canOpen ? (
          isWebsite ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} website prototype`}
              className="project-cover group relative block w-full aspect-video rounded-2xl overflow-hidden"
              style={{
                ...card,
                boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)",
              }}
            >
              {imageContent}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`View ${project.title} screenshots`}
              className="project-cover group relative block w-full aspect-video rounded-2xl overflow-hidden text-left"
              style={{
                ...card,
                boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)",
              }}
            >
              {imageContent}
            </button>
          )
        ) : (
          <div
            className="project-cover relative w-full aspect-video rounded-2xl overflow-hidden"
            style={{
              ...card,
              boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)",
            }}
          >
            {imageContent}
          </div>
        )}

        {canOpen && (
          <p className="mt-3 text-center text-xs text-white/40">
            {isWebsite
              ? "Click image to visit website prototype"
              : "Click image to explore project screenshots"}
          </p>
        )}
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span
            className="text-xs font-mono tracking-[0.1em]"
            style={{ color: "#B01030" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="text-[9px] font-mono uppercase tracking-widest text-white/30">
            {project.category}
          </span>
        </div>

        <h3 className="text-2xl font-bold tracking-tight text-white/90 mb-3 leading-tight">
          {project.title}
        </h3>

        <p className="text-sm leading-relaxed text-white/45 mb-6">
          {project.summary}
        </p>

        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {[
            ["Problem", project.problem],
            ["Solution", project.solution],
          ].map(([label, text]) => (
            <div key={label} className="rounded-xl p-4" style={card}>
              <h4
                className="text-[11px] font-semibold uppercase tracking-[0.1em] mb-2"
                style={{ color: "#B01030" }}
              >
                {label}
              </h4>
              <p className="text-xs leading-relaxed text-white/50">
                {text}
              </p>
            </div>
          ))}
        </div>

        <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/80 mb-3">
          {project.scopeLabel || "Project Highlights"}
        </h4>

        <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2 mb-6">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-xs text-white/50"
            >
              <Check
                size={13}
                className="mt-0.5 flex-shrink-0"
                style={{ color: "#B01030" }}
              />
              {feature}
            </li>
          ))}
        </ul>

        {project.stack?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((item) => (
              <Chip key={item}>{item}</Chip>
            ))}
          </div>
        )}

        <div
          className="flex flex-wrap items-center gap-2 p-4 rounded-xl"
          style={{
            background: "#0a0a0a",
            border: "1px dashed rgba(255,255,255,0.12)",
          }}
        >
          {project.workflow.map((step, i) => (
            <span key={step} className="flex items-center gap-2">
              <span
                className="wf-step text-[11px] font-medium px-3 py-1.5 rounded-lg whitespace-nowrap"
                style={{
                  background: "#151515",
                  border: "1px solid rgba(255,255,255,0.08)",
                  animationDelay: `${i * 1.2}s`,
                }}
              >
                {step}
              </span>

              {i < project.workflow.length - 1 && (
                <span
                  className="font-mono font-bold"
                  style={{ color: "#B01030" }}
                >
                  →
                </span>
              )}
            </span>
          ))}
        </div>

        {(project.demo || project.source) && (
          <div className="flex flex-wrap gap-4 mt-5">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-white/50 hover:text-red-500 transition-colors"
              >
                <ExternalLink size={12} />
                Live demo
              </a>
            )}

            {project.source && (
              <a
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-white/50 hover:text-red-500 transition-colors"
              >
                <Github size={12} />
                Source
              </a>
            )}
          </div>
        )}
      </div>

      {open && (
        <GalleryModal
          images={project.gallery}
          title={project.title}
          onClose={() => setOpen(false)}
        />
      )}
    </motion.article>
  );
};


// Projects are displayed in two distinct collections.
const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");

  const categories = [
    "All",
    "Website Development",
    "AI Automation",
  ];

  const showWebsites =
    filter === "All" || filter === "Website Development";

  const showAutomation =
    filter === "All" || filter === "AI Automation";

  return (
    <>
      <div
        className="flex flex-wrap gap-2 mb-14"
        role="group"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className="text-[11px] px-4 py-1.5 rounded-full transition-colors"
            style={{
              color:
                filter === category ? "#fff" : "rgba(255,255,255,0.5)",
              background: filter === category ? RED : "transparent",
              border: `1px solid ${filter === category ? RED : "rgba(255,255,255,0.1)"
                }`,
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {showWebsites && (
        <div className="mb-24">
          <div className="mb-10">
            <p
              className="text-[10px] font-mono uppercase tracking-[0.25em] mb-3"
              style={{ color: RED }}
            >
              01 / Website Development
            </p>

            <h3 className="text-2xl md:text-3xl font-bold text-white/90 mb-3">
              Web Experiences
            </h3>

            <p className="text-sm text-white/40 max-w-xl leading-relaxed">
              Designing and developing modern websites for different
              business industries, with a focus on user experience,
              visual presentation, and functionality.
            </p>
          </div>

          <div className="flex flex-col gap-20">
            {websiteProjects.map((project, index) => (
              <ProjectCase
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      )}

      {showAutomation && (
        <div>
          <div className="mb-10">
            <p
              className="text-[10px] font-mono uppercase tracking-[0.25em] mb-3"
              style={{ color: RED }}
            >
              02 / AI & Business Automation
            </p>

            <h3 className="text-2xl md:text-3xl font-bold text-white/90 mb-3">
              Intelligent Workflows
            </h3>

            <p className="text-sm text-white/40 max-w-xl leading-relaxed">
              Exploring how AI, n8n, and GoHighLevel can connect
              business processes, reduce repetitive work, and improve
              customer experiences.
            </p>
          </div>

          <div className="flex flex-col gap-20">
            {automationProjects.map((project, index) => (
              <ProjectCase
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

const CertCard = ({ cert, index, hidden }) => {
  const { name, url, image, date } = cert;
  const href = url?.startsWith("https://") ? url : image;

  const inner = (
    <>
      <div className="cert-preview">
        {image ? (
          <img
            src={image}
            alt={hidden ? "" : `${name} certificate`}
            loading="lazy"
          />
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
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.6,
      }}
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hidden ? -1 : undefined}
          className="cert-card"
        >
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
        const element = document.getElementById(id);

        if (element && window.scrollY >= element.offsetTop - 160) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen font-sans antialiased text-white/80"
      style={{ background: "#050505" }}
    >
      <ScrollProgress />

      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* SIDEBAR */}
        <aside
          className="lg:w-[300px] lg:sticky lg:top-0 lg:h-screen flex-shrink-0 overflow-y-auto"
          style={{ background: "rgba(10,10,10,0.95)" }}
        >
          <div className="flex flex-col p-7 h-full gap-6">
            <div className="flex flex-col items-center text-center gap-3 pt-4">
              <div
                className="w-20 h-20 rounded-full overflow-hidden"
                style={{
                  border: "2px solid rgba(220,20,60,0.6)",
                  boxShadow: "0 0 24px rgba(220,20,60,0.2)",
                }}
              >
                <img
                  src="/picture_profile.png"
                  alt="Patrick James Villamayor"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h1 className="text-sm font-semibold tracking-tight text-white/90">
                  Patrick James Z. Villamayor
                </h1>

                <p
                  className="text-[10px] font-mono mt-1 tracking-[0.15em] uppercase"
                  style={{ color: "rgba(220,20,60,0.8)" }}
                >
                  Software Developer &amp; AI Automation Specialist
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] text-white/30">
                <MapPin size={10} style={{ color: RED }} />
                Angono, Rizal, Philippines
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={RESUME}
                download
                className="flex items-center justify-center gap-2 text-[11px] font-medium text-white py-2 rounded-lg"
                style={{ background: RED }}
              >
                <Download size={12} />
                Download Resume
              </a>

              <div className="grid grid-cols-3 gap-2">
                {socials.map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    title={label}
                    aria-label={label}
                    target={label === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center justify-center py-2 rounded-lg text-white/30 hover:text-red-500 transition-colors"
                    style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            <nav className="hidden lg:flex flex-col gap-0.5 mt-auto">
              {navItems.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="flex items-center gap-3 text-[11px] px-3 py-1.5 rounded-lg text-left transition-all"
                  style={{
                    color:
                      activeSection === id
                        ? RED
                        : "rgba(255,255,255,0.3)",
                    background:
                      activeSection === id
                        ? "rgba(220,20,60,0.06)"
                        : "transparent",
                  }}
                >
                  <span
                    className="w-px h-3 rounded-full"
                    style={{
                      background:
                        activeSection === id
                          ? RED
                          : "rgba(255,255,255,0.08)",
                    }}
                  />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1 min-w-0 px-8 lg:px-16 pb-24">
          {/* HERO */}
          <section
            id="hero"
            className="min-h-screen flex flex-col justify-center py-24"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <p
                className="text-[10px] font-mono tracking-[0.3em] uppercase mb-8"
                style={{ color: "rgba(220,20,60,0.7)" }}
              >
                Portfolio — {new Date().getFullYear()}
              </p>

              <h2
                className="font-bold tracking-tight mb-6 leading-[1.05] text-white/90"
                style={{
                  fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                  fontFamily: "Georgia, serif",
                }}
              >
                Software Developer &amp;
                <br />
                <span style={{ color: RED }}>
                  AI Automation Specialist
                </span>
              </h2>

              <p className="text-sm leading-relaxed mb-10 max-w-md text-white/45">
                Building software and intelligent automation that solve
                real-world problems.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2 text-xs font-medium text-white px-5 py-2.5 rounded-lg"
                  style={{ background: RED }}
                >
                  Explore Projects <ArrowRight size={13} />
                </button>
              </div>
            </motion.div>
          </section>

          {/* ABOUT */}
          <Section id="about" number={1} title="About">
            <div className="max-w-2xl flex flex-col gap-5">
              <p className="text-sm leading-relaxed text-white/55">
                I&apos;m a software developer based in the Philippines who
                builds on both sides of the stack and connects the pieces
                with automation. I work on web applications and backend
                systems, and I use AI integrations and workflow tools to
                turn repetitive business processes into reliable automated
                ones.
              </p>

              <p className="text-sm leading-relaxed text-white/55">
                I learn by building: I pick a real problem, ship a working
                version, and improve it from there.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {aboutPoints.map((point) => (
                  <span
                    key={point}
                    className="text-[11px] px-3 py-1.5 rounded-full text-white/55"
                    style={{
                      border: "1px solid rgba(220,20,60,0.22)",
                      background: "rgba(220,20,60,0.05)",
                    }}
                  >
                    {point}
                  </span>
                ))}
              </div>
            </div>
          </Section>

          {/* PROJECTS */}
          <Section id="projects" number={2} title="Projects">
            <ProjectsSection />
          </Section>


          {/* SKILLS */}
          <Section id="skills" number={3} title="Skills">
            <div className="space-y-8">
              {/* Skills introduction */}
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <p
                    className="text-[10px] font-mono uppercase tracking-[0.25em] mb-3"
                    style={{ color: RED }}
                  >
                    Technical Toolkit / 2026
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-white/90 tracking-tight">
                    Tools I use to build.
                  </h3>
                  <p className="text-sm text-white/40 mt-2 max-w-lg leading-relaxed">
                    Technologies and platforms I work with across software
                    development, backend systems, and business automation.
                  </p>
                </div>

                <div
                  className="flex items-center gap-3 px-4 py-3 rounded-xl w-fit"
                  style={{
                    background: "rgba(220,20,60,0.06)",
                    border: "1px solid rgba(220,20,60,0.2)",
                  }}
                >
                  <Code2 size={17} style={{ color: RED }} />
                  <div>
                    <p className="text-lg font-bold text-white/90 leading-none">
                      {skillGroups.reduce((total, group) => total + group.items.length, 0)}
                    </p>
                    <p className="text-[9px] font-mono uppercase tracking-widest text-white/35 mt-1">
                      Technologies & Tools
                    </p>
                  </div>
                </div>
              </div>

              {/* Skill category dashboard */}

              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {skillGroups.map(({ label, icon: GroupIcon, items }, index) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    whileHover={{ y: -5 }}
                    className={`group relative rounded-2xl p-5 overflow-hidden transition-all duration-300 ${index === skillGroups.length - 1 ? "xl:col-start-2" : ""
                      }`}
                    style={{
                      background: "linear-gradient(145deg, #111111, #090909)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <div
                      className="absolute -top-16 -right-16 w-36 h-36 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: "rgba(220,20,60,0.10)",
                        filter: "blur(45px)",
                      }}
                    />

                    <div className="relative flex items-start justify-between mb-6">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{
                          background: "rgba(220,20,60,0.10)",
                          border: "1px solid rgba(220,20,60,0.2)",
                        }}
                      >
                        <GroupIcon size={20} style={{ color: RED }} />
                      </div>

                      <span className="text-[10px] font-mono text-white/25">
                        {String(index + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="relative mb-4">
                      <h3 className="text-sm font-semibold text-white/85">
                        {label}
                      </h3>
                      <p className="text-[10px] text-white/30 mt-1">
                        {items.length} {items.length === 1 ? "technology" : "technologies"}
                      </p>
                    </div>

                    <div className="relative flex flex-wrap gap-2">
                      {items.map(({ name, Icon, color }) => (
                        <div
                          key={name}
                          className="inline-flex items-center gap-2 px-2.5 py-2 rounded-lg transition-all duration-200 hover:bg-white/[0.06]"
                          style={{
                            background: "rgba(255,255,255,0.025)",
                            border: "1px solid rgba(255,255,255,0.06)",
                          }}
                        >
                          <Icon size={14} style={{ color }} />
                          <span className="text-[10px] text-white/60">
                            {name}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div
                      className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                      style={{ background: RED }}
                    />
                  </motion.div>
                ))}
              </div>


              {/* Technology ticker */}
              <div
                className="relative overflow-hidden rounded-xl py-4"
                style={{
                  background: "#0b0b0b",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="flex items-center gap-3 mb-3 px-4">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: RED }}
                  />
                  <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/35">
                    Technologies in my toolkit
                  </p>
                </div>

                <div className="flex overflow-hidden">
                  <motion.div
                    className="flex items-center gap-8 whitespace-nowrap"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                      duration: 35,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    {[0, 1].map((copy) => (
                      <div
                        key={copy}
                        className="flex items-center gap-8 pr-8"
                      >
                        {skillGroups.flatMap((group) => group.items).map(
                          ({ name, Icon, color }, index) => (
                            <span
                              key={`${copy}-${name}-${index}`}
                              className="inline-flex items-center gap-2 text-[11px] text-white/40"
                            >
                              <Icon size={14} style={{ color }} />
                              {name}
                            </span>
                          )
                        )}
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </Section>

          {/* CERTIFICATIONS */}
          <Section id="certifications" number={4} title="Certifications">
            <div className="marquee">
              <div className="marquee-track">
                {[false, true].map((hidden) => (
                  <div
                    key={hidden ? "b" : "a"}
                    className="marquee-half"
                  >
                    {certifications.map((cert, index) => (
                      <CertCard
                        key={cert.name}
                        cert={cert}
                        index={index}
                        hidden={hidden}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Section>


          {/* CONTACT */}
          <Section id="contact" number={5} title="Contact">
            <div
              className="relative overflow-hidden rounded-3xl"
              style={{
                background: "linear-gradient(135deg, #111111 0%, #080808 65%, #120509 100%)",
                border: "1px solid rgba(255,255,255,0.09)",
              }}
            >
              {/* Decorative background elements */}
              <div
                className="absolute -top-32 -right-20 w-96 h-96 rounded-full pointer-events-none"
                style={{
                  background: "rgba(220,20,60,0.10)",
                  filter: "blur(90px)",
                }}
              />

              <div
                className="absolute bottom-0 right-0 text-[clamp(8rem,20vw,18rem)] font-black leading-none select-none pointer-events-none"
                style={{
                  color: "rgba(220,20,60,0.035)",
                  fontFamily: "Georgia, serif",
                }}
              >
                PJ
              </div>

              <div className="relative grid lg:grid-cols-[1.3fr_0.7fr] gap-12 p-7 md:p-12 lg:p-14">
                {/* Main message */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-8">
                    <span
                      className="w-8 h-px"
                      style={{ background: RED }}
                    />
                    <p
                      className="text-[10px] font-mono uppercase tracking-[0.25em]"
                      style={{ color: RED }}
                    >
                      Have a project in mind?
                    </p>
                  </div>

                  <h3
                    className="font-bold leading-[1.05] tracking-tight text-white/90 mb-6"
                    style={{
                      fontSize: "clamp(2.5rem, 6vw, 4.8rem)",
                      fontFamily: "Georgia, serif",
                    }}
                  >
                    Let's build
                    <br />
                    something
                    <br />
                    <span style={{ color: RED }}>that matters.</span>
                  </h3>

                  <p className="text-sm leading-relaxed text-white/45 max-w-md mb-9">
                    Have an idea, a problem to solve, or an opportunity to
                    explore? I'd love to hear about it. Let's connect and
                    see what we can create together.
                  </p>

                  <a
                    href={`mailto:${EMAIL}`}
                    className="group inline-flex items-center justify-between gap-6 w-fit px-5 py-4 rounded-xl text-white transition-all duration-300 hover:translate-y-[-3px]"
                    style={{
                      background: RED,
                      boxShadow: "0 10px 30px rgba(220,20,60,0.18)",
                    }}
                  >
                    <span className="flex items-center gap-3">
                      <Mail size={17} />
                      <span className="text-sm font-semibold">
                        Let's talk
                      </span>
                    </span>
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </div>

                {/* Contact details */}
                <div className="flex flex-col justify-center gap-4">
                  <div
                    className="rounded-2xl p-5 md:p-6"
                    style={{
                      background: "rgba(255,255,255,0.025)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/30 mb-5">
                      Get in touch
                    </p>

                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          background: "rgba(220,20,60,0.12)",
                          color: RED,
                        }}
                      >
                        <Mail size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] text-white/35 mb-1">
                          Email address
                        </p>
                        <a
                          href={`mailto:${EMAIL}`}
                          className="text-xs text-white/80 hover:text-red-500 transition-colors break-all"
                        >
                          {EMAIL}
                        </a>
                      </div>
                    </div>

                    <div
                      className="h-px my-5"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    />

                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/30 mb-4">
                      Find me online
                    </p>

                    <div className="flex flex-col gap-2">
                      <a
                        href={LINKEDIN}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-xl p-3 transition-all duration-200 hover:bg-white/[0.05]"
                        style={{
                          border: "1px solid rgba(255,255,255,0.07)",
                        }}
                      >
                        <span className="flex items-center gap-3">
                          <Linkedin size={17} className="text-white/50 group-hover:text-white transition-colors" />
                          <span className="text-xs text-white/65">
                            LinkedIn
                          </span>
                        </span>
                        <ExternalLink
                          size={13}
                          className="text-white/25 group-hover:text-red-500 transition-colors"
                        />
                      </a>

                      <a
                        href={GITHUB}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-xl p-3 transition-all duration-200 hover:bg-white/[0.05]"
                        style={{
                          border: "1px solid rgba(255,255,255,0.07)",
                        }}
                      >
                        <span className="flex items-center gap-3">
                          <Github size={17} className="text-white/50 group-hover:text-white transition-colors" />
                          <span className="text-xs text-white/65">
                            GitHub
                          </span>
                        </span>
                        <ExternalLink
                          size={13}
                          className="text-white/25 group-hover:text-red-500 transition-colors"
                        />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 px-2">
                    <MapPin size={14} style={{ color: RED }} />
                    <span className="text-[11px] text-white/35">
                      Angono, Rizal, Philippines
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom decorative line */}
              <div
                className="relative h-px w-full"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(220,20,60,0.6), transparent)",
                }}
              />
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
