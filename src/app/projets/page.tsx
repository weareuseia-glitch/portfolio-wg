"use client";

import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import styles from "./projets.module.css";

export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <section className={styles.hero}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className={styles.label}>Portfolio</p>
            <h1 className={styles.title}>
              Tous les <span className={styles.titleAccent}>Projets</span>
            </h1>
            <p className={styles.description}>
              Projets illustrant mon expertise en automatisation, IA et développement web.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grille de projets */}
      <section className={styles.projects}>
        <div className="container">
          <div className={styles.projectGrid}>
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
