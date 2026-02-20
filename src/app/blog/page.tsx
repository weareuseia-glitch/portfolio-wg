"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import BlogCard from "@/components/BlogCard";
import { blogArticles } from "@/data/blog";
import styles from "./blog.module.css";

const categories = ["Tous", "Automatisation", "Intelligence Artificielle", "Développement Web"];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredArticles = selectedCategory === "Tous"
    ? blogArticles
    : blogArticles.filter(article => article.category === selectedCategory);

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
            <p className={styles.label}>Blog</p>
            <h1 className={styles.title}>
              <span className={styles.titleAccent}>Articles</span>
            </h1>
            <p className={styles.description}>
              Guides techniques, analyses et retours d'expérience sur l'automatisation, l'IA et le développement web.
            </p>
          </motion.div>

          {/* Filtres de catégories */}
          <motion.div
            className={styles.filters}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.filterBtn} ${selectedCategory === category ? styles.filterBtnActive : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
                <span className={styles.filterCount}>
                  {category === "Tous" 
                    ? blogArticles.length 
                    : blogArticles.filter(a => a.category === category).length}
                </span>
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Grille d'articles */}
      <section className={styles.articles}>
        <div className="container">
          <div className={styles.articleGrid}>
            {filteredArticles.map((article, index) => (
              <BlogCard key={article.id} article={article} index={index} />
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className={styles.noResults}>
              <p>Aucun article trouvé dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
