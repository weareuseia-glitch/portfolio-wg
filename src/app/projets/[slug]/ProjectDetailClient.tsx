"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { use, useState } from "react";
import { projects } from "@/data/projects";
import WorkflowRenderer from "@/components/immersive/WorkflowRenderer";
import ChatbotRenderer from "@/components/immersive/ChatbotRenderer";
import WebsiteRenderer from "@/components/immersive/WebsiteRenderer";
import DashboardRenderer from "@/components/immersive/DashboardRenderer";
import MobileAppRenderer from "@/components/immersive/MobileAppRenderer";
import styles from "./project.module.css";

export default function ProjectDetailClient({ slug }: { slug: string }) {
    const project = projects.find((p) => p.slug === slug);
    const [activeScreenIndex, setActiveScreenIndex] = useState(0);

    if (!project) {
        notFound();
    }

    const activeScreen = project.screens.length > 0 ? project.screens[activeScreenIndex] : null;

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
                        <Link href="/" className={styles.backLink}>
                            ← Retour aux projets
                        </Link>

                        <div className={styles.heroMeta}>
                            <span className={styles.category}>
                                {project.category === "Automatisation"
                                    ? "AUTOMATION"
                                    : project.category === "Intelligence Artificielle"
                                        ? "AI"
                                        : "WEB"}
                            </span>
                            <span className={styles.year}>{project.year}</span>
                        </div>

                        <h1 className={styles.title}>{project.title}</h1>
                        <p className={styles.description}>{project.description}</p>

                        <div className={styles.techStack}>
                            {project.technologies.map((tech) => (
                                <span key={tech} className={styles.techBadge}>
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Navigation des écrans */}
            {project.screens.length > 1 && (
                <section className={styles.screenNav}>
                    <div className="container">
                        <div className={styles.screenTabs}>
                            {project.screens.map((screen, index) => (
                                <button
                                    key={screen.id}
                                    className={`${styles.screenTab} ${index === activeScreenIndex ? styles.screenTabActive : ""}`}
                                    onClick={() => setActiveScreenIndex(index)}
                                    style={{
                                        borderColor: index === activeScreenIndex ? project.colors.primary : "transparent"
                                    }}
                                >
                                    <span className={styles.screenTabNumber}>{String(index + 1).padStart(2, "0")}</span>
                                    <span className={styles.screenTabTitle}>{screen.title}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Rendu immersif du projet */}
            {activeScreen && (
                <section className={styles.immersive}>
                    <div className="container">
                        <motion.div
                            key={activeScreenIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className={styles.screenHeader}>
                                <h2 className={styles.screenTitle}>{activeScreen.title}</h2>
                                <p className={styles.screenDescription}>{activeScreen.description}</p>
                            </div>

                            <div className={styles.renderContainer}>
                                {project.renderType === "mobile-app" && activeScreen.content.mobileUI && (
                                    <MobileAppRenderer
                                        screens={[activeScreen]}
                                        colors={project.colors}
                                    />
                                )}

                                {project.renderType === "workflow" && activeScreen.content.workflowUI && (
                                    <WorkflowRenderer
                                        nodes={activeScreen.content.workflowUI.nodes}
                                        connections={activeScreen.content.workflowUI.connections}
                                        colors={project.colors}
                                    />
                                )}

                                {project.renderType === "chatbot" && activeScreen.content.chatUI && (
                                    <ChatbotRenderer
                                        messages={activeScreen.content.chatUI.messages}
                                        inputPlaceholder={activeScreen.content.chatUI.inputPlaceholder}
                                        suggestions={activeScreen.content.chatUI.suggestions}
                                        colors={project.colors}
                                    />
                                )}

                                {project.renderType === "website" && activeScreen.content.websiteUI && (
                                    <WebsiteRenderer
                                        content={activeScreen.content}
                                        colors={project.colors}
                                    />
                                )}

                                {project.renderType === "dashboard" && activeScreen.content.dashboardUI && (
                                    <DashboardRenderer
                                        widgets={activeScreen.content.dashboardUI.widgets}
                                        sidebar={activeScreen.content.dashboardUI.sidebar}
                                        header={activeScreen.content.dashboardUI.header}
                                        colors={project.colors}
                                    />
                                )}
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Résultats */}
            <section className={styles.results}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className={styles.sectionTitle}>Résultats</h2>
                        <div className={styles.resultsGrid}>
                            {project.results.map((result, index) => (
                                <motion.div
                                    key={index}
                                    className={styles.resultCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <div className={styles.resultNumber} style={{ color: project.colors.primary }}>
                                        {String(index + 1).padStart(2, "0")}
                                    </div>
                                    <p className={styles.resultText}>{result}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <div className="container">
                    <motion.div
                        className={styles.ctaInner}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className={styles.ctaTitle}>
                            Intéressé par un projet similaire ?
                        </h2>
                        <p className={styles.ctaText}>
                            Discutons de votre projet et voyons comment je peux vous aider.
                        </p>
                        <div className={styles.ctaActions}>
                            <Link href="/contact" className="btn btn-primary">
                                Me contacter
                                <span>→</span>
                            </Link>
                            <Link href="/" className="btn">
                                Voir tous les projets
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
