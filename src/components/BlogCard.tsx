"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { BlogArticle } from "@/data/blog";
import styles from "./BlogCard.module.css";

interface BlogCardProps {
  article: BlogArticle;
  index: number;
}

export default function BlogCard({ article, index }: BlogCardProps) {
  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/blog/${article.slug}`} className={styles.cardLink}>
        {/* Header avec catégorie et date */}
        <div className={styles.cardHeader}>
          <span className={styles.category}>{article.category}</span>
          <span className={styles.date}>
            {new Date(article.publishedDate).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "short",
              day: "numeric"
            })}
          </span>
        </div>

        {/* Titre */}
        <h3 className={styles.title}>{article.title}</h3>

        {/* Excerpt */}
        <p className={styles.excerpt}>{article.excerpt}</p>

        {/* Footer avec tags et temps de lecture */}
        <div className={styles.cardFooter}>
          <div className={styles.tags}>
            {article.tags.slice(0, 3).map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
          <span className={styles.readTime}>{article.readTime}</span>
        </div>

        {/* Badge featured si applicable */}
        {article.featured && (
          <div className={styles.featuredBadge}>
            <span>★</span>
            Featured
          </div>
        )}
      </Link>
    </motion.article>
  );
}
