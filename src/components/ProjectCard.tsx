"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: {
    id: string;
    slug: string;
    title: string;
    description: string;
    category: string;
    year: string;
    thumbnail: string;
    link?: string;
  };
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const isExternal = project.link?.startsWith('http');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={project.link || `/projets/${project.slug}`}
        className={styles.card}
        target={isExternal ? "_blank" : "_self"}
        rel={isExternal ? "noopener noreferrer" : ""}
      >
        {/* Barre supérieure type fenêtre/onglet */}
        <div className={styles.windowBar}>
          <div className={styles.windowDots}>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
          </div>
          <div className={styles.windowTitle}>{project.title}</div>
          <div className={styles.windowIndicator}>
            <span className={styles.statusDot}></span>
          </div>
        </div>

        {/* Capture d'écran du projet */}
        <div className={styles.preview}>
          <div className={styles.previewInner}>
            <div className={styles.mockupScreen}>
              <div className={styles.mockupHeader}>
                <div className={styles.mockupNav}></div>
                <div className={styles.mockupNav}></div>
              </div>
              <div className={styles.mockupContent}>
                <div className={styles.mockupSidebar}>
                  <div className={styles.mockupItem}></div>
                  <div className={styles.mockupItem}></div>
                  <div className={styles.mockupItem}></div>
                </div>
                <div className={styles.mockupMain}>
                  <div className={styles.mockupBlock}></div>
                  <div className={styles.mockupGrid}>
                    <div className={styles.mockupCard}></div>
                    <div className={styles.mockupCard}></div>
                    <div className={styles.mockupCard}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Informations sous la preview */}
        <div className={styles.info}>
          <div className={styles.meta}>
            <span className={styles.category}>
              {project.category === "Automatisation"
                ? "AUTOMATION"
                : project.category === "Intelligence Artificielle"
                  ? "AI"
                  : "WEB"}
            </span>
            <span className={styles.year}>{project.year}</span>
          </div>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.description}>{project.description}</p>
        </div>

        {/* Effet hover */}
        <div className={styles.hoverGlow}></div>
      </Link>
    </motion.div>
  );
}
