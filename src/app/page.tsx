"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";
import ProjectCard from "@/components/ProjectCard";
import GlitchText from "@/components/GlitchText";
import { projects } from "@/data/projects";
import styles from "./page.module.css";

const services = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Automatisation n8n",
    description: "Workflows sur mesure pour connecter vos outils et éliminer les tâches manuelles.",
    stack: ["n8n", "API REST", "Webhooks"]
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="22" />
        <line x1="8" y1="22" x2="16" y2="22" />
      </svg>
    ), // Brain/Mic replacement for AI
    title: "Solutions IA & RAG",
    description: "Assistants intelligents connectés à vos données pour un support précis et contextuel.",
    stack: ["OpenAI", "LangChain", "Python"]
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="0" ry="0" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Développement Web",
    description: "Applications performantes et épurées, conçues pour convertir et durer.",
    stack: ["Next.js", "React", "Node.js"]
  },
];

const featuredProjects = [
  projects.find(p => p.id === "08"), // BJ Hunt
  projects.find(p => p.id === "09"), // MenuKR
  projects.find(p => p.id === "07"), // HashBJ
].filter(Boolean) as any[];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] as const } },
};

export default function HomePage() {
  return (
    <>
      {/* ═══ HERO GRID COMPACT ═══ */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>

            {/* LEFT: IMAGE PLACEHOLDER (Swiss Ratio) */}
            <motion.div
              className={styles.imageSide}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.imagePlaceholder}>
                <img
                  src="/welmangbaguidi.jpg"
                  alt="Welman Gbaguidi"
                  className={styles.heroImage}
                />
              </div>
            </motion.div>

            {/* RIGHT: CONTENT (Dense & Typographic) */}
            <motion.div
              className={styles.contentSide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className={styles.heroTitle}>
                <GlitchText titles={[
                  "Expert n8n & AI Automation.",
                  "Développeur Frontend & Design.",
                  "AI Researcher & Data Science."
                ]} />
              </h1>

              <div className={styles.heroSubtitle}>
                Conception d'écosystèmes numériques autonomes.<br />
                Next.js — Python — LLM RAG
              </div>

              <div className={styles.heroActions}>
                <Link href="/projets" className={styles.btnPrimary}>
                  Portfolio
                </Link>
                <Link href="/contact" className={styles.btnSecondary}>
                  Contact
                </Link>
              </div>

              {/* Stats: Brutalist Line */}
              <div className={styles.miniStats}>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>50+</span>
                  <span className={styles.statLabel}>Automations</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>12</span>
                  <span className={styles.statLabel}>Projets</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>100%</span>
                  <span className={styles.statLabel}>Satisfaction</span>
                </div>
              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* ═══ SERVICES COMPACT ═══ */}
      <section className={styles.services}>
        <div className="container">
          <SectionReveal>
            <div className={styles.sectionHead}>
              <div className={styles.sectionLine} />
              <span className={styles.sectionTag}>Expertise</span>
              <h2 className={styles.sectionTitle}>Solutions Techniques</h2>
            </div>
          </SectionReveal>

          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <motion.div
                key={i}
                className={styles.serviceCard}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <span className={styles.serviceIcon}>{s.icon}</span>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceDesc}>{s.description}</p>
                <div>
                  {s.stack.map(t => <span key={t} className={styles.techTag}>{t}</span>)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PROJECTS ═══ */}
      <section className={styles.projects}>
        <div className="container">
          <div className={styles.projectsHeader}>
            <div>
              <div className={styles.sectionLine} />
              <span className={styles.sectionTag}>Portfolio</span>
              <h2 className={styles.sectionTitle}>Réalisations</h2>
            </div>
          </div>

          <div className={styles.projectGrid}>
            {featuredProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>

          <div className={styles.viewAllContainer}>
            <Link href="/projets" className={styles.viewAllLink}>Tout voir →</Link>
          </div>
        </div>
      </section>

      {/* ═══ CTA STRICT ═══ */}
      <section className={styles.cta}>
        <div className="container">
          <SectionReveal>
            <div className={styles.ctaCard}>
              <h2 className={styles.ctaTitle}>Prêt à accélérer ?</h2>
              <div className={styles.heroActions} style={{ justifyContent: 'center' }}>
                <Link href="/contact" className={styles.btnPrimary}>
                  Démarrer un projet
                </Link>
                <a href="mailto:contact@welmangbaguidi.com" className={styles.btnSecondary}>
                  contact@welmangbaguidi.com
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
