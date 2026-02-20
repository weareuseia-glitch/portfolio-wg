"use client";

import { motion } from "framer-motion";
import styles from "./WebsiteRenderer.module.css";
import type { ScreenContent } from "@/data/projects";

interface WebsiteRendererProps {
  content: ScreenContent;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
}

export default function WebsiteRenderer({ content, colors }: WebsiteRendererProps) {
  const { websiteUI } = content;
  
  if (!websiteUI) return null;

  return (
    <div className={styles.container}>
      {/* Header */}
      {websiteUI.header && (
        <motion.div
          className={styles.header}
          style={{ background: colors.background, borderColor: colors.primary }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.logo} style={{ color: colors.primary }}>
            {websiteUI.header.logo}
          </div>
          <nav className={styles.nav}>
            {websiteUI.header.menu.map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className={styles.navLink}
                style={{ color: colors.text }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>
        </motion.div>
      )}

      {/* Hero */}
      {websiteUI.hero && (
        <motion.div
          className={styles.hero}
          style={{ background: `linear-gradient(135deg, ${colors.primary}15, ${colors.secondary}15)` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className={styles.heroTitle}
            style={{ color: colors.text }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {websiteUI.hero.title}
          </motion.h1>
          <motion.p
            className={styles.heroSubtitle}
            style={{ color: colors.text, opacity: 0.7 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {websiteUI.hero.subtitle}
          </motion.p>
          <motion.button
            className={styles.heroCta}
            style={{ background: colors.primary, color: "#ffffff" }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
          >
            {websiteUI.hero.cta}
          </motion.button>
        </motion.div>
      )}

      {/* Sections */}
      {websiteUI.sections.map((section, sectionIndex) => (
        <motion.div
          key={sectionIndex}
          className={styles.section}
          style={{ background: colors.background }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
        >
          {section.title && (
            <h2 className={styles.sectionTitle} style={{ color: colors.text }}>
              {section.title}
            </h2>
          )}
          <p className={styles.sectionContent} style={{ color: colors.text, opacity: 0.8 }}>
            {section.content}
          </p>
          {section.items && section.items.length > 0 && (
            <div className={styles.itemsGrid}>
              {section.items.map((item, itemIndex) => (
                <motion.div
                  key={itemIndex}
                  className={styles.item}
                  style={{ borderColor: colors.primary }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: itemIndex * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <span style={{ color: colors.text }}>{item}</span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      ))}

      {/* Footer */}
      {websiteUI.footer && (
        <motion.div
          className={styles.footer}
          style={{ background: colors.text, color: colors.background }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.footerLinks}>
            {websiteUI.footer.links.map((link, index) => (
              <a key={index} href="#" className={styles.footerLink}>
                {link}
              </a>
            ))}
          </div>
          <div className={styles.footerCopy}>
            © 2026 Tous droits réservés
          </div>
        </motion.div>
      )}
    </div>
  );
}
