"use client";

import SectionReveal from "@/components/SectionReveal";
import styles from "./contact.module.css";

export default function ContactPage() {
    return (
        <>
            <section className={styles.pageHeader}>
                <div className="container">
                    <SectionReveal>
                        <p className="section-label">Prendre contact</p>
                        <h1 className={styles.pageTitle}>Démarrons une conversation</h1>
                        <p className={styles.pageDescription}>
                            Vous avez un projet d&apos;automatisation, d&apos;intelligence artificielle
                            ou de développement web ? Décrivez votre besoin et je vous
                            répondrai sous 24 heures avec une première analyse et une
                            proposition d&apos;approche.
                        </p>
                    </SectionReveal>
                </div>
            </section>

            <section className={`section section-bordered`}>
                <div className="container">
                    <div className={styles.contactGrid}>
                        <div className={styles.formSection}>
                            <SectionReveal>
                                <form className={styles.form}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.formLabel}>
                                            <span className={styles.labelIndex}>01</span>
                                            Nom complet
                                        </label>
                                        <input
                                            type="text"
                                            className={styles.formInput}
                                            placeholder="Votre nom et prénom"
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.formLabel}>
                                            <span className={styles.labelIndex}>02</span>
                                            Adresse email
                                        </label>
                                        <input
                                            type="email"
                                            className={styles.formInput}
                                            placeholder="votre@email.com"
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.formLabel}>
                                            <span className={styles.labelIndex}>03</span>
                                            Type de projet
                                        </label>
                                        <select className={styles.formSelect}>
                                            <option value="">Sélectionnez un domaine</option>
                                            <option value="automation">Automatisation n8n</option>
                                            <option value="ai">Intelligence Artificielle</option>
                                            <option value="web">Développement Web</option>
                                            <option value="consulting">Conseil & Audit</option>
                                            <option value="other">Autre</option>
                                        </select>
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.formLabel}>
                                            <span className={styles.labelIndex}>04</span>
                                            Budget estimé
                                        </label>
                                        <select className={styles.formSelect}>
                                            <option value="">Fourchette budgétaire</option>
                                            <option value="small">Moins de 2 000 €</option>
                                            <option value="medium">2 000 € — 5 000 €</option>
                                            <option value="large">5 000 € — 15 000 €</option>
                                            <option value="enterprise">Plus de 15 000 €</option>
                                        </select>
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.formLabel}>
                                            <span className={styles.labelIndex}>05</span>
                                            Description du projet
                                        </label>
                                        <textarea
                                            className={styles.formTextarea}
                                            rows={6}
                                            placeholder="Décrivez votre projet, vos objectifs et vos contraintes..."
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary">
                                        Envoyer le message
                                        <span>→</span>
                                    </button>
                                </form>
                            </SectionReveal>
                        </div>

                        <div className={styles.infoSection}>
                            <SectionReveal delay={0.2}>
                                <div className={styles.contactInfo}>
                                    <div className={styles.infoBlock}>
                                        <p className="mono-label">Email direct</p>
                                        <a href="mailto:contact@welmangbaguidi.com" className={styles.infoLink}>
                                            contact@welmangbaguidi.com
                                        </a>
                                    </div>
                                    <div className={styles.infoDivider}></div>
                                    <div className={styles.infoBlock}>
                                        <p className="mono-label">Réponse garantie</p>
                                        <p className={styles.infoText}>Sous 24 heures ouvrées</p>
                                    </div>
                                    <div className={styles.infoDivider}></div>
                                    <div className={styles.infoBlock}>
                                        <p className="mono-label">Localisation</p>
                                        <p className={styles.infoText}>Afrique de l&apos;Ouest — Remote</p>
                                    </div>
                                    <div className={styles.infoDivider}></div>
                                    <div className={styles.infoBlock}>
                                        <p className="mono-label">Réseaux</p>
                                        <div className={styles.socialLinks}>
                                            <a href="https://github.com/Welman123-Pro" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>GitHub ↗</a>
                                            <a href="https://www.linkedin.com/in/welman-gbaguidi-005959226" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>LinkedIn ↗</a>
                                            <a href="https://www.facebook.com/welmangbaguidi/" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>Facebook ↗</a>
                                            <a href="https://www.pinterest.com/welmangbaguidi/" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>Pinterest ↗</a>
                                        </div>
                                    </div>
                                    <div className={styles.infoDivider}></div>
                                    <div className={styles.infoBlock}>
                                        <p className="mono-label">Disponibilité</p>
                                        <div className={styles.availBadge}>
                                            <span className={styles.availDot}></span>
                                            <span>Disponible pour nouvelles missions</span>
                                        </div>
                                    </div>
                                </div>
                            </SectionReveal>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
