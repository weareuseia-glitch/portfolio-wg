"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { blogArticles, getArticleBySlug } from "@/data/blog";
import styles from "./article.module.css";

export default function ArticleClient({ slug }: { slug: string }) {
    const article = getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    // Articles similaires (même catégorie)
    const relatedArticles = blogArticles
        .filter(a => a.category === article.category && a.slug !== article.slug)
        .slice(0, 3);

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
                        <Link href="/blog" className={styles.backLink}>
                            ← Retour aux articles
                        </Link>

                        <div className={styles.meta}>
                            <span className={styles.category}>{article.category}</span>
                            <span className={styles.date}>
                                {new Date(article.publishedDate).toLocaleDateString("fr-FR", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric"
                                })}
                            </span>
                            <span className={styles.readTime}>{article.readTime}</span>
                        </div>

                        <h1 className={styles.title}>{article.title}</h1>
                        <p className={styles.excerpt}>{article.excerpt}</p>

                        <div className={styles.tags}>
                            {article.tags.map((tag) => (
                                <span key={tag} className={styles.tag}>
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className={styles.author}>
                            <div className={styles.authorAvatar}>
                                {article.author.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className={styles.authorInfo}>
                                <div className={styles.authorName}>{article.author.name}</div>
                                <div className={styles.authorRole}>{article.author.role}</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Contenu de l'article */}
            <section className={styles.content}>
                <div className="container">
                    <motion.article
                        className={styles.article}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div
                            className={styles.articleContent}
                            dangerouslySetInnerHTML={{ __html: article.content || '<p>Contenu en cours de rédaction...</p>' }}
                        />

                        {/* Sources */}
                        {article.sources && article.sources.length > 0 && (
                            <div className={styles.sources}>
                                <h3>Sources</h3>
                                <ul>
                                    {article.sources.map((source, index) => (
                                        <li key={index}>
                                            <a href={source.url} target="_blank" rel="noopener noreferrer">
                                                {source.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </motion.article>
                </div>
            </section>

            {/* Articles similaires */}
            {relatedArticles.length > 0 && (
                <section className={styles.related}>
                    <div className="container">
                        <h2 className={styles.relatedTitle}>Articles similaires</h2>
                        <div className={styles.relatedGrid}>
                            {relatedArticles.map((relatedArticle) => (
                                <Link
                                    key={relatedArticle.slug}
                                    href={`/blog/${relatedArticle.slug}`}
                                    className={styles.relatedCard}
                                >
                                    <span className={styles.relatedCategory}>
                                        {relatedArticle.category}
                                    </span>
                                    <h3 className={styles.relatedCardTitle}>
                                        {relatedArticle.title}
                                    </h3>
                                    <p className={styles.relatedExcerpt}>
                                        {relatedArticle.excerpt}
                                    </p>
                                    <span className={styles.relatedReadTime}>
                                        {relatedArticle.readTime}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
